import { api } from '../api.js';
import { appointmentCard } from '../components/appointmentCard.js';
import { toast } from '../components/toast.js';
import { openModal, closeModal } from '../components/modal.js';
import { state, rememberPhone } from '../state.js';
import { esc, todayISO } from '../utils/format.js';

export async function myAppointmentsView(el) {
  el.innerHTML = `
    <h2 class="section-title">My appointments</h2>
    <form id="lookup" class="toolbar">
      <div class="grow"><input name="phone" placeholder="Enter your mobile number, e.g. 017xxxxxxxx" value="${esc(state.lastPhone)}" required /></div>
      <button class="btn" type="submit">Show my appointments</button>
    </form>
    <div id="list" class="grid grid-2"></div>`;

  const list = el.querySelector('#list');

  async function load(phone) {
    const rows = await api.appointments({ patientPhone: phone });
    list.innerHTML = rows.length
      ? rows.map((a) => appointmentCard(a)).join('')
      : '<div class="empty">No appointments found for this number yet.</div>';
    list.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => handleAction(btn.dataset.action, btn.dataset.id, phone));
    });
  }

  async function handleAction(action, id, phone) {
    try {
      if (action === 'cancel') {
        if (!confirm('Cancel this appointment?')) return;
        await api.cancel(id);
        toast('Appointment cancelled');
        load(phone);
      }
      if (action === 'reschedule') {
        const modal = openModal(`
          <h3 style="margin-top:0">Reschedule appointment</h3>
          <div class="field"><label>New date</label><input id="rs-date" type="date" min="${todayISO()}" value="${todayISO()}" /></div>
          <div class="field"><label>New time (HH:MM)</label><input id="rs-time" type="time" value="17:00" /></div>
          <button class="btn" id="rs-save">Save new time</button>
          <button class="btn secondary" id="rs-close">Close</button>`);
        modal.querySelector('#rs-close').addEventListener('click', closeModal);
        modal.querySelector('#rs-save').addEventListener('click', async () => {
          try {
            await api.reschedule(id, {
              date: modal.querySelector('#rs-date').value,
              time: modal.querySelector('#rs-time').value,
            });
            closeModal();
            toast('Appointment rescheduled');
            load(phone);
          } catch (err) { toast(err.message, 'error'); }
        });
      }
    } catch (err) { toast(err.message, 'error'); }
  }

  el.querySelector('#lookup').addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = new FormData(e.target).get('phone');
    rememberPhone(phone);
    load(phone).catch((err) => toast(err.message, 'error'));
  });

  if (state.lastPhone) load(state.lastPhone).catch(() => {});
}
