import { esc } from '../utils/format.js';

export function statCard(icon, value, label) {
  return `
    <div class="card stat-card">
      <div style="font-size:26px">${icon}</div>
      <div class="value">${esc(value)}</div>
      <div class="label">${esc(label)}</div>
    </div>`;
}
