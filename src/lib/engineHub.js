export const SEO_ENGINE_CODES = [
  'ea888', 'ea211', 'b48', 'b58', 'n20', 'om651', 'om654', 'm271', 'm274',
];

export function faultMatchesEngine(fault, engineCode) {
  const needle = String(engineCode || '').toLowerCase();
  if (!needle) return false;
  const haystack = `${fault?.title || ''} ${fault?.model || ''} ${fault?.contentHtml || ''}`.toLowerCase();
  return haystack.includes(needle);
}

export function latestFaultDate(faults) {
  const times = faults
    .map((fault) => new Date(fault?.date || fault?.updated || 0).getTime())
    .filter((time) => Number.isFinite(time) && time > 0);
  if (!times.length) return null;
  return new Date(Math.max(...times));
}
