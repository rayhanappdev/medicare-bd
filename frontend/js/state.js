export const state = {
  theme: localStorage.getItem('medicare_theme') || 'light',
  lastPhone: localStorage.getItem('medicare_phone') || '',
};

export function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem('medicare_theme', state.theme);
}

export function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme();
}

export function rememberPhone(phone) {
  state.lastPhone = phone;
  localStorage.setItem('medicare_phone', phone);
}
