import { taka, initials, esc } from '../utils/format.js';

export function doctorCard(doctor) {
  return `
    <article class="card doctor-card">
      <div class="doctor-head">
        <div class="avatar">${initials(doctor.name)}</div>
        <div>
          <h3 style="margin:0">${esc(doctor.name)}</h3>
          <span class="badge">${doctor.departmentIcon} ${esc(doctor.department)}</span>
        </div>
      </div>
      <p class="muted" style="margin:14px 0 6px">${esc(doctor.degree)} · ${doctor.experienceYears} yrs experience</p>
      <p class="muted" style="margin:0 0 6px">🏥 ${esc(doctor.hospital)}</p>
      <p style="margin:0 0 14px">⭐ ${doctor.rating} <span class="muted">(${doctor.reviews} reviews)</span></p>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="fee">${taka(doctor.fee)}</span>
        <a class="btn small" href="#/doctors/${doctor.id}">Book Appointment</a>
      </div>
    </article>`;
}
