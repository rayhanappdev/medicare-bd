import { api } from '../api.js';
import { toast } from '../components/toast.js';
import { taka, initials, esc, todayISO } from '../utils/format.js';
import { state, rememberPhone } from '../state.js';

export async function doctorProfileView(el, id) {
  const doctor = await api.doctor(id);
  let selectedTime = '';

  el.innerHTML = `
    <p style="margin-top:22px"><a href="#/doctors">← All doctors</a></p>
    <section class="card">
      <div class="doctor-head">
        <div class="avatar" style="width:76px;height:76px;font-size:30px">${initials(doctor.name)}</div>
        <div>
          <h2 style="margin:0">${esc(doctor.name)}</h2>
          <span class="badge">${doctor.departmentIcon} ${esc(doctor.department)}</span>
          <p class="muted" style="margin:8px 0 0">${esc(doctor.degree)} · ${doctor.experienceYears} years experience · ⭐ ${doctor.rating} (${doctor.reviews} reviews)</p>
        </div>
        <div style="margin-left:auto;text-align:right">
          <div class="fee">${taka(doctor.fee)}</div>
          <span class="muted">consultation fee</span>
        </div>
      </div>
      <p style="line-height:1.6">${esc(doctor.bio)}</p>
      <p class="muted">🏥 ${esc(doctor.hospital)}<br/>📅 Chamber days: ${doctor.days.join(', ')}</p>
    </section>

    <section class="card" style="margin-top:20px">
      <h3 style="margin-top:0">Book an appointment</h3>
      <div class="field" style="max-width:260px">
        <label for="date">Choose date</label>
        <input id="date" type="date" min="${todayISO()}" value="${todayISO()}" />
      </div>
      <div id="slots" class="slot-grid"></div>
      <form id="booking-form">
        <div class="grid grid-2">
          <div class="field"><label>Patient name *</label><input name="patientName" required placeholder="e.g. Md. Rabbi Rayhan" /></div>
          <div class="field"><label>Mobile number *</label><input name="patientPhone" required placeholder="017xxxxxxxx" value="${esc(state.lastPhone)}" /></div>
          <div class="field"><label>Age</label><input name="patientAge" type="number" min="0" max="130" /></div>
          <div class="field"><label>Gender</label>
            <select name="patientGender"><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select>
          </div>
        </div>
        <div class="field"><label>Reason for visit</label><textarea name="reason" rows="2" placeholder="Briefly describe your problem"></textarea></div>
        <button class="btn" type="submit">Confirm Booking · ${taka(doctor.fee)}</button>
      </form>
    </section>`;

  const dateInput = el.querySelector('#date');
  const slotsEl = el.querySelector('#slots');

  async function loadSlots() {
    selectedTime = '';
    const result = await api.slots(id, dateInput.value);
    if (!result.isWorkingDay) {
      slotsEl.innerHTML = `<span class="muted">No chamber on ${result.day}. Please pick another date.</span>`;
      return;
    }
    slotsEl.innerHTML = result.slots.map((s) => `
      <button type="button" class="slot" data-time="${s.time}" ${s.available ? '' : 'disabled'}>${s.label}</button>`).join('');
    slotsEl.querySelectorAll('.slot:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => {
        slotsEl.querySelectorAll('.slot').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedTime = btn.dataset.time;
      });
    });
  }

  dateInput.addEventListener('change', loadSlots);
  await loadSlots();

  el.querySelector('#booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!selectedTime) return toast('Please select a time slot first', 'error');
    const form = new FormData(e.target);
    try {
      const appt = await api.book({
        doctorId: id,
        patientName: form.get('patientName'),
        patientPhone: form.get('patientPhone'),
        patientAge: form.get('patientAge') || undefined,
        patientGender: form.get('patientGender') || undefined,
        reason: form.get('reason') || undefined,
        date: dateInput.value,
        time: selectedTime,
      });
      rememberPhone(appt.patientPhone);
      toast(`Booked! Serial ${appt.serial} with ${appt.doctorName}`);
      location.hash = '#/my-appointments';
    } catch (err) {
      toast(err.message, 'error');
      loadSlots();
    }
  });
}
