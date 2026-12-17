import { taka, formatDate, esc } from '../utils/format.js';

export function appointmentCard(appt, { admin = false } = {}) {
  const actions = [];
  if (appt.status === 'confirmed') {
    actions.push(`<button class="btn small secondary" data-action="reschedule" data-id="${appt.id}">Reschedule</button>`);
    actions.push(`<button class="btn small danger" data-action="cancel" data-id="${appt.id}">Cancel</button>`);
    if (admin) actions.push(`<button class="btn small" data-action="complete" data-id="${appt.id}">Complete</button>`);
  }
  return `
    <article class="card">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <h3 style="margin:0 0 4px">${esc(appt.doctorName)}</h3>
          <span class="badge">${esc(appt.department)}</span>
          <span class="badge ${appt.status}">${appt.status}</span>
        </div>
        <div style="text-align:right">
          <strong>${formatDate(appt.date)}</strong><br/>
          <span class="muted">${appt.time} · ${esc(appt.serial)}</span>
        </div>
      </div>
      <p class="muted" style="margin:12px 0 4px">🏥 ${esc(appt.hospital)} · 👤 ${esc(appt.patientName)} (${esc(appt.patientPhone)})</p>
      <p style="margin:0 0 14px">📝 ${esc(appt.reason)} · <strong>${taka(appt.fee)}</strong></p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">${actions.join('')}</div>
    </article>`;
}
