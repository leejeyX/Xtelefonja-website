(() => {
  const start = Date.parse('2026-12-23T00:00:00+01:00');
  const end = Date.parse('2027-01-07T00:00:00+01:00');
  const panels = document.querySelectorAll('[data-befana-2027]');
  let timer;

  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    const active = now >= start && now < end;
    panels.forEach((panel) => { panel.hidden = !active; });
    const next = now < start ? start : active ? end : null;
    if (next !== null) timer = setTimeout(refresh, Math.min(next - now, 2147483647));
  }

  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
  });
})();
