import { navbar, footer } from './components/navbar.js';
import { homeView } from './views/home.js';
import { doctorsView } from './views/doctors.js';
import { doctorProfileView } from './views/doctorProfile.js';
import { myAppointmentsView } from './views/myAppointments.js';
import { dashboardView } from './views/dashboard.js';
import { toast } from './components/toast.js';

export async function render() {
  const app = document.getElementById('app');
  const hash = location.hash || '#/';
  const [path, queryString] = hash.slice(1).split('?');
  const query = Object.fromEntries(new URLSearchParams(queryString || ''));
  const active = path === '/' ? '#/' : `#${path.split('/').slice(0, 2).join('/')}`;

  app.innerHTML = `${navbar(active)}<main class="container" id="view"></main>${footer()}`;
  const view = document.getElementById('view');

  try {
    if (path === '/' || path === '') await homeView(view);
    else if (path === '/doctors') await doctorsView(view, query);
    else if (path.startsWith('/doctors/')) await doctorProfileView(view, path.split('/')[2]);
    else if (path === '/my-appointments') await myAppointmentsView(view);
    else if (path === '/dashboard') await dashboardView(view);
    else view.innerHTML = '<div class="empty">Page not found.</div>';
  } catch (err) {
    view.innerHTML = `<div class="empty">⚠️ ${err.message}</div>`;
    toast(err.message, 'error');
  }
  window.scrollTo({ top: 0 });
}
