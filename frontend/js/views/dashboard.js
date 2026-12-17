import { api, auth } from '../api.js';
import { statCard } from '../components/statCard.js';
import { barChart } from '../components/chart.js';
import { appointmentCard } from '../components/appointmentCard.js';
import { toast } from '../components/toast.js';
import { taka, esc } from '../utils/format.js';

export async function dashboardView(el) {
  if (!auth.isAdmin) {
    el.innerHTML = `
      <div class="empty" style="margin-top:60px">
        <div style="font-size:44px">🔐</div>
        <h2>Admin dashboard</h2>
        <p>Please log in as admin to see hospital statistics, patients and manage appointments.</p>
        <p class="muted">Demo login: admin@medicare.bd / admin123</p>
      </div>`;
    return;
  }

  const [stats, appointments, patients] = await Promise.all([
    api.stats(),
    api.appointments({ status: 'confirmed' }),
    api.patients(),
  ]);
  const t = stats.totals;

  el.innerHTML = `
    <h2 class="section-title">Hospital dashboard</h2>
    <div class="grid grid-4">
      ${statCard('👨‍⚕️', t.doctors, 'Doctors')}
      ${statCard('🧑‍🤝‍🧑', t.patients, 'Patients')}
      ${statCard('📅', t.upcoming, 'Upcoming appointments')}
      ${statCard('💰', taka(t.revenueBdt), 'Revenue (booked + completed)')}
    </div>
    <div class="grid grid-2" style="margin-top:20px">
      <section class="card">
        <h3 style="margin-top:0">Appointments by department</h3>
        <canvas id="dept-chart" class="chart"></canvas>
      </section>
      <section class="card">
        <h3 style="margin-top:0">Next 7 days</h3>
        <canvas id="week-chart" class="chart"></canvas>
        <p class="muted">Confirmed: ${stats.byStatus.confirmed} · Completed: ${stats.byStatus.completed} · Cancelled: ${stats.byStatus.cancelled}</p>
      </section>
    </div>
    <h2 class="section-title">Upcoming appointments</h2>
    <div class="grid grid-2" id="upcoming">
      ${appointments.length ? appointments.map((a) => appointmentCard(a, { admin: true })).join('') : '<div class="empty">No upcoming appointments.</div>'}
    </div>
    <h2 class="section-title">Patients</h2>
    <section class="card" style="overflow:auto">
      <table class="table">
        <thead><tr><th>Name</th><th>Phone</th><th>Age</th><th>Blood</th><th>Address</th></tr></thead>
        <tbody>${patients.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.phone)}</td><td>${p.age ?? '—'}</td><td>${esc(p.bloodGroup || '—')}</td><td>${esc(p.address || '—')}</td></tr>`).join('')}</tbody>
      </table>
    </section>`;

  barChart(el.querySelector('#dept-chart'),
    stats.byDepartment.map((d) => d.department.split(' ')[0]),
    stats.byDepartment.map((d) => d.appointments));
  barChart(el.querySelector('#week-chart'),
    stats.next7Days.map((d) => d.date.slice(5)),
    stats.next7Days.map((d) => d.appointments), '#2563eb');

  el.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        if (btn.dataset.action === 'complete') await api.complete(btn.dataset.id);
        if (btn.dataset.action === 'cancel') await api.cancel(btn.dataset.id);
        toast('Appointment updated');
        dashboardView(el);
      } catch (err) { toast(err.message, 'error'); }
    });
  });
}
