/* Offline, read-only search over supplied essay labels and original paragraphs. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ESSAY_SEARCH = api;
})(typeof window === 'object' ? window : globalThis, function () {
  'use strict';
  const normalize = value => String(value == null ? '' : value).normalize('NFKC').toLocaleLowerCase('zh-CN').replace(/\s+/g, ' ').trim();
  const strings = value => Array.isArray(value) ? value.map(String).filter(Boolean) : value ? [String(value)] : [];
  const unique = values => [...new Set(values.filter(Boolean))];
  function tokenize(query) {
    const seen = new Set();
    return String(query == null ? '' : query).normalize('NFKC').split(/[\s,，、+＋;；]+/u).map(s => s.trim()).filter(s => {
      const key = normalize(s);
      if (!key || seen.has(key)) return false;
      seen.add(key); return true;
    });
  }
  function create(corpus) {
    const essays = Array.isArray(corpus && corpus.essays) ? corpus.essays : [];
    const themes = Array.isArray(corpus && corpus.themeCategories) ? corpus.themeCategories.slice() : unique(essays.flatMap(e => [String(e.primaryTheme || ''), ...strings(e.secondaryThemes)]));
    const suggestions = unique(essays.flatMap(e => [e.primaryTheme, ...strings(e.secondaryThemes), e.primaryKeyword,
      ...strings(e.auxiliaryKeywords), ...(Array.isArray(e.keywords) ? e.keywords.flatMap(k => [k.term, ...strings(k.aliases)]) : []),
      ...(Array.isArray(e.techniques) ? e.techniques.map(t => t.name) : [])]).map(v => String(v || '')));
    const prepared = essays.map((essay, order) => {
      const paragraphs = (Array.isArray(essay.paragraphs) ? essay.paragraphs : []).filter(p => p && typeof p.text === 'string').map(p => ({ id: String(p.id), text: p.text, normalized: normalize(p.text) }));
      if (!paragraphs.length && typeof essay.body === 'string' && essay.body) paragraphs.push({ id: 'body', text: essay.body, normalized: normalize(essay.body) });
      const paragraphIds = new Set(paragraphs.map(p => p.id));
      const keywords = (Array.isArray(essay.keywords) ? essay.keywords : []).filter(k => k && k.term).map(k => ({
        term: String(k.term), normalized: normalize(k.term), aliases: strings(k.aliases),
        primary: normalize(k.term) === normalize(essay.primaryKeyword) || k.role === '主关键词' || k.role === 'primary',
        paragraphIds: unique((Array.isArray(k.evidence) ? k.evidence : []).flatMap(ev => strings(ev.paragraphIds))).filter(id => paragraphIds.has(id))
      }));
      for (const term of unique([String(essay.primaryKeyword || ''), ...strings(essay.auxiliaryKeywords)])) {
        if (!keywords.some(k => k.normalized === normalize(term))) keywords.push({ term, normalized: normalize(term), aliases: [], primary: normalize(term) === normalize(essay.primaryKeyword), paragraphIds: [] });
      }
      return { essay, order, paragraphs, keywords, paragraphIds, title: normalize(essay.title), summary: normalize(essay.summary),
        themes: [essay.primaryTheme, ...strings(essay.secondaryThemes)].filter(Boolean).map((value, i) => ({ value: String(value), normalized: normalize(value), primary: i === 0 })),
        techniques: (Array.isArray(essay.techniques) ? essay.techniques : []).filter(t => t && t.name).map(t => ({ name: String(t.name), normalized: normalize(t.name), paragraphIds: strings(t.paragraphIds).filter(id => paragraphIds.has(id)) })) };
    });
    function termMatches(item, term, scope) {
      const q = normalize(term), found = [];
      const add = (kind, value, weight, more = {}) => found.push({ query: term, kind, value, ...more, weight });
      if (scope !== 'technique') {
        for (const k of item.keywords) {
          if (k.normalized.includes(q)) add(k.primary ? 'primary_keyword' : 'keyword', k.term,
            k.normalized === q ? (k.primary ? 150 : 120) : (k.primary ? 105 : 85), { paragraphIds: k.paragraphIds.slice(), aliases: k.aliases.slice() });
          for (const alias of k.aliases) {
            const a = normalize(alias);
            if (a.includes(q)) add('synonym', alias, a === q ? (k.primary ? 140 : 115) : (k.primary ? 100 : 80),
              { canonical: k.term, role: k.primary ? 'primary' : 'auxiliary', paragraphIds: k.paragraphIds.slice(), aliases: k.aliases.slice() });
          }
        }
        for (const t of item.themes) if (t.normalized.includes(q)) add('theme', t.value,
          t.normalized === q ? (t.primary ? 130 : 115) : (t.primary ? 100 : 90), { primary: t.primary });
        if (item.title.includes(q)) add('title', item.essay.title, item.title === q ? 145 : 95);
        if (item.summary.includes(q)) add('summary', term, 45);
        const literal = item.paragraphs.filter(p => p.normalized.includes(q));
        if (literal.length) add('body', term, 35, { paragraphIds: literal.map(p => p.id) });
      }
      if (scope === 'technique' || scope === 'all') {
        for (const t of item.techniques) if (t.normalized.includes(q)) add('technique', t.name, t.normalized === q ? 125 : 80, { paragraphIds: t.paragraphIds.slice() });
      }
      return found.sort((a, b) => b.weight - a.weight);
    }
    function makeSnippets(item, matches, highlightTerms) {
      const needles = unique(highlightTerms.map(normalize));
      const candidates = item.paragraphs.map((p, order) => {
        const literal = needles.filter(n => n && p.normalized.includes(n));
        const evidence = matches.filter(m => m.paragraphIds && m.paragraphIds.includes(p.id));
        return { p, order, literal, evidence, weight: literal.length * 8 + evidence.length * 5 };
      });
      const chosen = [];
      const covered = new Set();
      for (let i = 0; i < 2 && candidates.length; i++) {
        candidates.sort((a, b) => {
          const anew = a.evidence.filter(m => !covered.has(normalize(m.query))).length;
          const bnew = b.evidence.filter(m => !covered.has(normalize(m.query))).length;
          return (b.weight + bnew * 8) - (a.weight + anew * 8) || a.order - b.order;
        });
        const best = candidates.shift();
        if (!best || (i > 0 && best.weight === 0)) break;
        chosen.push({ id: best.p.id, text: best.p.text, highlightTerms: highlightTerms.filter(t => best.p.normalized.includes(normalize(t))) });
        best.evidence.forEach(m => covered.add(normalize(m.query)));
      }
      return chosen;
    }
    function search(query = '', options = {}) {
      const terms = tokenize(query), scope = ['content', 'technique', 'all'].includes(options.scope) ? options.scope : 'content';
      const theme = normalize(options.theme), results = [];
      for (const item of prepared) {
        if (theme && !item.themes.some(t => t.normalized === theme)) continue;
        const byTerm = terms.map(t => termMatches(item, t, scope));
        if (byTerm.some(matches => matches.length === 0)) continue;
        const weighted = byTerm.flat();
        const matches = weighted.map(({ weight, ...m }) => m);
        const highlightTerms = unique([...terms, ...matches.flatMap(m => m.kind === 'synonym' || m.kind === 'primary_keyword' || m.kind === 'keyword' ? [m.canonical || m.value, ...strings(m.aliases)] : [])]);
        const score = byTerm.reduce((sum, row) => sum + row[0].weight + Math.min(row.length - 1, 9) / 100, 0);
        results.push({ essay: item.essay, matches, snippets: makeSnippets(item, matches, highlightTerms), highlightTerms, score, order: item.order });
      }
      results.sort((a, b) => b.score - a.score || a.order - b.order);
      return { query: String(query == null ? '' : query), terms, results: results.map(({ order, ...r }) => r), total: results.length };
    }
    function suggest(query = '', options = {}) {
      const terms = tokenize(query), last = normalize(terms[terms.length - 1] || '');
      const limit = Math.max(0, Math.min(20, Number(options.limit) || 8));
      return suggestions.map((value, order) => ({ value, order, normalized: normalize(value) })).filter(s => !last || s.normalized.includes(last))
        .sort((a, b) => Number(b.normalized === last) - Number(a.normalized === last) || Number(b.normalized.startsWith(last)) - Number(a.normalized.startsWith(last)) || a.order - b.order)
        .slice(0, limit).map(s => s.value);
    }
    return Object.freeze({ search, suggest, themes: Object.freeze(themes.slice()) });
  }
  return Object.freeze({ create, normalize, tokenize });
});
