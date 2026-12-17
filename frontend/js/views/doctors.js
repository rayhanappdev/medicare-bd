import { api } from '../api.js';
import { doctorCard } from '../components/doctorCard.js';
import { esc } from '../utils/format.js';

export async function doctorsView(el, query) {
  const departments = await api.departments();
  el.innerHTML = `
    <h2 class="section-title">Find your doctor</h2>
    <div class="toolbar">
      <div class="grow"><input id="search" type="search" placeholder="Search doctor, hospital or degree…" /></div>
      <select id="department">
        <option value="">All departments</option>
        ${departments.map((d) => `<option value="${d.id}" ${query.department === d.id ? 'selected' : ''}>${d.icon} ${esc(d.name)}</option>`).join('')}
      </select>
      <select id="sort">
        <option value="rating">Top rated</option>
        <option value="feeAsc">Fee: low to high</option>
        <option value="feeDesc">Fee: high to low</option>
        <option value="experience">Most experienced</option>
      </select>
    </div>
    <div id="results" class="grid grid-3"></div>`;

  const results = el.querySelector('#results');
  async function load() {
    const params = {
      search: el.querySelector('#search').value.trim(),
      department: el.querySelector('#department').value,
      sort: el.querySelector('#sort').value,
    };
    const doctors = await api.doctors(params);
    results.innerHTML = doctors.length
      ? doctors.map(doctorCard).join('')
      : '<div class="empty">No doctors match your search. Try another keyword.</div>';
  }
  el.querySelector('#search').addEventListener('input', load);
  el.querySelector('#department').addEventListener('change', load);
  el.querySelector('#sort').addEventListener('change', load);
  await load();
}
