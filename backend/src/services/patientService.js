'use strict';
const store = require('../models/store');
const { HttpError } = require('../utils/http');
const { validatePatient } = require('../models/patient');
const { normalizePhone } = require('../utils/validation');
const { makeId } = require('../utils/id');

function listPatients({ search = '' } = {}) {
  let rows = [...store.load().patients];
  if (search) {
    const q = search.toLowerCase();
    rows = rows.filter((p) => `${p.name} ${p.phone} ${p.address}`.toLowerCase().includes(q));
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}

function getPatient(id) {
  const patient = store.load().patients.find((p) => p.id === id);
  if (!patient) throw new HttpError(404, 'Patient not found');
  return patient;
}

function findOrCreatePatient({ name, phone, age, gender }) {
  const data = store.load();
  const normalized = normalizePhone(phone);
  let patient = data.patients.find((p) => p.phone === normalized);
  if (!patient) {
    patient = {
      id: makeId('pat'),
      ...validatePatient({ name, phone, age, gender }),
      createdAt: new Date().toISOString(),
    };
    data.patients.push(patient);
  }
  return patient;
}

function createPatient(body) {
  const data = store.load();
  const clean = validatePatient(body);
  if (data.patients.some((p) => p.phone === clean.phone)) {
    throw new HttpError(409, 'A patient with this phone number already exists');
  }
  const patient = { id: makeId('pat'), ...clean, createdAt: new Date().toISOString() };
  data.patients.push(patient);
  store.save();
  return patient;
}

function patientHistory(id) {
  const patient = getPatient(id);
  const data = store.load();
  return {
    patient,
    appointments: data.appointments.filter((a) => a.patientId === id),
    prescriptions: data.prescriptions.filter((r) => r.patientId === id),
  };
}

module.exports = { listPatients, getPatient, createPatient, findOrCreatePatient, patientHistory };
