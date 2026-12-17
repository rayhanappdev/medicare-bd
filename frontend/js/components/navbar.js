import { auth } from '../api.js';

const LINKS = [
  ['#/', 'Home'],
  ['#/doctors', 'Doctors'],
  ['#/my-appointments', 'My Appointments'],
  ['#/dashboard', 'Dashboard'],
];

export function navbar(active) {
  const links = LINKS.map(([href, label]) =>
    `<a href="${href}" class="${active === href ? 'active' : ''}">${label}</a>`).join('');
  return `
    <nav class="navbar">
      <a class="logo" href="#/">🏥 MediCare <span>BD</span></a>
      <div class="nav-links">
        ${links}
        <a href="#" id="theme-toggle" title="Toggle theme">🌙</a>
        <a href="#" id="auth-link">${auth.isAdmin ? 'Logout' : 'Admin Login'}</a>
      </div>
    </nav>`;
}

export function footer() {
  return `<div class="footer">MediCare BD — Doctor Appointment & Hospital Management System<br/>Built by Md Rabbi Rayhan · Dhaka, Bangladesh</div>`;
}
