import { render } from './router.js';
import { applyTheme, toggleTheme } from './state.js';
import { api, auth } from './api.js';
import { openModal, closeModal } from './components/modal.js';
import { toast } from './components/toast.js';

applyTheme();

document.addEventListener('click', async (e) => {
  if (e.target.id === 'theme-toggle') {
    e.preventDefault();
    toggleTheme();
  }
  if (e.target.id === 'auth-link') {
    e.preventDefault();
    if (auth.isAdmin) {
      auth.token = null;
      toast('Logged out');
      render();
      return;
    }
    const modal = openModal(`
      <h3 style="margin-top:0">Admin login</h3>
      <form id="login-form">
        <div class="field"><label>Email</label><input name="email" type="email" value="admin@medicare.bd" required /></div>
        <div class="field"><label>Password</label><input name="password" type="password" value="admin123" required /></div>
        <button class="btn" type="submit" style="width:100%">Login</button>
        <p class="muted" style="text-align:center">Demo credentials are pre-filled.</p>
      </form>`);
    modal.querySelector('#login-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const form = new FormData(ev.target);
      try {
        const { token } = await api.login(form.get('email'), form.get('password'));
        auth.token = token;
        closeModal();
        toast('Welcome back, Admin');
        location.hash = '#/dashboard';
        render();
      } catch (err) { toast(err.message, 'error'); }
    });
  }
});

window.addEventListener('hashchange', render);
render();
