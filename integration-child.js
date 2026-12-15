/* Bridge only: the supplied corpus and matching engine are unchanged. */
(() => {
  'use strict';
  const embedded = window.parent !== window;
  const $ = id => document.getElementById(id);
  const workbook = $('sourceWorkbook');
  if (workbook) {workbook.target = '_blank';workbook.rel = 'noopener';}
  if (!embedded) return;
  let lastCommand = 0;
  function report() {
    window.parent.postMessage({
      type:'kq:essay:status', essayCount:window.ESSAY_SMART_APP?.getStatus().essayCount ?? window.ESSAY_CORPUS?.essays?.length ?? 0,
      mode:$('smartPanel')?.hidden ? 'search' : 'match'
    }, '*');
  }
  window.addEventListener('message', event => {
    if (event.source !== window.parent || !event.data || event.data.type !== 'kq:essay:command') return;
    const command = event.data;
    if (!Number.isSafeInteger(command.id) || command.id <= lastCommand) return;
    lastCommand = command.id;
    const match = command.mode === 'match';
    $(match ? 'modeMatch' : 'modeClassic')?.click();
    if (typeof command.query === 'string') {
      const query = command.query.slice(0, match ? 6000 : 1000);
      if (match) window.ESSAY_SMART_APP.search(query);
      else window.ESSAY_APP.search(query);
    }
    report();
  });
  $('modeClassic')?.addEventListener('click', report);
  $('modeMatch')?.addEventListener('click', report);
  if (window.ESSAY_APP && window.ESSAY_SMART_APP) {
    window.parent.postMessage({type:'kq:essay:ready',essayCount:window.ESSAY_SMART_APP.getStatus().essayCount}, '*');
    report();
  }
})();
