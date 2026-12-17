'use strict';
const store = require('../models/store');
const { HttpError } = require('../utils/http');
const { validatePrescription } = require('../models/prescription');
const { getDoctor } = require('./doctorService');
const { getPatient } = require('./patientService');
const { makeId, serialNo } = require('../utils/id');

function enrich(rx) {
  const data = store.load();
  const doctor = data.doctors.find((d) => d.id === rx.doctorId);
  const patient = data.patients.find((p) => p.id === rx.patientId);
  return {
    ...rx,
    doctorName: doctor ? doctor.name : 'Unknown doctor',
    patientName: patient ? patient.name : 'Unknown patient',
  };
}

function listPrescriptions({ patientId = '', doctorId = '' } = {}) {
  let rows = [...store.load().prescriptions];
  if (patientId) rows = rows.filter((r) => r.patientId === patientId);
  if (doctorId) rows = rows.filter((r) => r.doctorId === doctorId);
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(enrich);
}

function getPrescription(id) {
  const rx = store.load().prescriptions.find((r) => r.id === id);
  if (!rx) throw new HttpError(404, 'Prescription not found');
  return enrich(rx);
}

function createPrescription(body) {
  const clean = validatePrescription(body);
  getDoctor(clean.doctorId);
  getPatient(clean.patientId);
  const data = store.load();
  const rx = {
    id: makeId('rx'),
    serial: serialNo('RX', data.prescriptions.length),
    ...clean,
    createdAt: new Date().toISOString(),
  };
  data.prescriptions.push(rx);
  if (clean.appointmentId) {
    const appt = data.appointments.find((a) => a.id === clean.appointmentId);
    if (appt && appt.status === 'confirmed') appt.status = 'completed';
  }
  store.save();
  return enrich(rx);
}

module.exports = { listPrescriptions, getPrescription, createPrescription };
