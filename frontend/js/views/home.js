import { api } from '../api.js';
import { doctorCard } from '../components/doctorCard.js';
import { statCard } from '../components/statCard.js';
import { esc } from '../utils/format.js';

export async function homeView(el) {
  el.innerHTML = '<div class="empty">Loading MediCare BD…</div>';
  const [departments, doctors] = await Promise.all([api.departments(), api.doctors({ sort: 'rating' })]);
  el.innerHTML = `
    <section class="hero">
      <h1>Book a doctor appointment in minutes 🩺</h1>
      <p>Find trusted doctors across Dhaka hospitals, pick a time slot that suits you,
      and manage your visits, prescriptions and follow-ups from one place.</p>
      <a class="btn" href="#/doctors" style="background:#fff;color:#0b7a68">Find a Doctor →</a>
      <a class="btn secondary" href="#/my-appointments">My Appointments</a>
    </section>
    <div class="grid grid-4">
      ${statCard('👨‍⚕️', doctors.length, 'Specialist doctors')}
      ${statCard('🏥', departments.length, 'Departments')}
      ${statCard('⭐', '4.8', 'Average rating')}
      ${statCard('🕐', '7 days', 'Slot booking window')}
    </div>
    <h2 class="section-title">Departments</h2>
    <div class="grid grid-4">
      ${departments.map((d) => `
        <a class="card" href="#/doctors?department=${d.id}" style="color:inherit">
          <div style="font-size:34px">${d.icon}</div>
          <h3 style="margin:10px 0 4px">${esc(d.name)}</h3>
          <p class="muted" style="margin:0 0 8px">${esc(d.description)}</p>
          <span class="badge">${d.doctorCount} doctors</span>
        </a>`).join('')}
    </div>
    <h2 class="section-title">Top rated doctors</h2>
    <div class="grid grid-3">${doctors.slice(0, 6).map(doctorCard).join('')}</div>`;
}
