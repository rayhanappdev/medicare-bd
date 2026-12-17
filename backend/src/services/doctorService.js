'use strict';
const store = require('../models/store');
const { HttpError } = require('../utils/http');
const { validateDoctor, withDepartment } = require('../models/doctor');
const { makeId } = require('../utils/id');

function listDoctors({ search = '', department = '', sort = 'rating' } = {}) {
  const { doctors, departments } = store.load();
  let rows = doctors.map((d) => withDepartment(d, departments));
  if (department) rows = rows.filter((d) => d.departmentId === department || d.department === department);
  if (search) {
    const q = search.toLowerCase();
    rows = rows.filter((d) =>
      [d.name, d.hospital, d.department, d.degree].join(' ').toLowerCase().includes(q));
  }
  const sorters = {
    rating: (a, b) => b.rating - a.rating,
    feeAsc: (a, b) => a.fee - b.fee,
    feeDesc: (a, b) => b.fee - a.fee,
    experience: (a, b) => b.experienceYears - a.experienceYears,
  };
  return rows.sort(sorters[sort] || sorters.rating);
}

function getDoctor(id) {
  const { doctors, departments } = store.load();
  const doctor = doctors.find((d) => d.id === id);
  if (!doctor) throw new HttpError(404, 'Doctor not found');
  return withDepartment(doctor, departments);
}

function createDoctor(body) {
  const data = store.load();
  const doctor = { id: makeId('doc'), ...validateDoctor(body, data.departments) };
  data.doctors.push(doctor);
  store.save();
  return withDepartment(doctor, data.departments);
}

function updateDoctor(id, body) {
  const data = store.load();
  const idx = data.doctors.findIndex((d) => d.id === id);
  if (idx === -1) throw new HttpError(404, 'Doctor not found');
  const merged = { ...data.doctors[idx], ...body, id };
  data.doctors[idx] = { id, ...validateDoctor(merged, data.departments) };
  store.save();
  return withDepartment(data.doctors[idx], data.departments);
}

function deleteDoctor(id) {
  const data = store.load();
  const before = data.doctors.length;
  data.doctors = data.doctors.filter((d) => d.id !== id);
  if (data.doctors.length === before) throw new HttpError(404, 'Doctor not found');
  store.save();
  return { deleted: id };
}

function listDepartments() {
  const { departments, doctors } = store.load();
  return departments.map((dept) => ({
    ...dept,
    doctorCount: doctors.filter((d) => d.departmentId === dept.id).length,
  }));
}

module.exports = { listDoctors, getDoctor, createDoctor, updateDoctor, deleteDoctor, listDepartments };
