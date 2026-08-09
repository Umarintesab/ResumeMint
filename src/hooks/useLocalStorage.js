export function loadStore() {
  try {
    const raw = localStorage.getItem('resumemint_v1');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch { return null; }
}
export function saveStore(data) {
  try { localStorage.setItem('resumemint_v1', JSON.stringify(data)); return true; }
  catch { return false; }
}
