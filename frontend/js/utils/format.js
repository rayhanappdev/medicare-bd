export const taka = (n) => `৳${Number(n || 0).toLocaleString('en-IN')}`;

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });
}

export function initials(name) {
  return name.replace(/^Dr\.\s*/, '').split(' ').filter(Boolean).slice(0, 2)
    .map((w) => w[0]).join('').toUpperCase();
}

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
