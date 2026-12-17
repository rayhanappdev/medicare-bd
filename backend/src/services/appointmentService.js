'use strict';
const store = require('../models/store');
const { HttpError } = require('../utils/http');
const { validateBooking } = require('../models/appointment');
const { assertSlotFree } = require('./slotService');
const { findOrCreatePatient } = require('./patientService');
const { normalizePhone } = require('../utils/validation');
const { makeId, serialNo } = require('../utils/id');
const { isValidISODate, isValidTime, todayISO } = require('../utils/dates');

function enrich(appointment) {
  const data = store.load();
  const doctor = data.doctors.find((d) => d.id === appointment.doctorId);
  const dept = doctor && data.departments.find((d) => d.id === doctor.departmentId);
  return {
    ...appointment,
    doctorName: doctor ? doctor.name : 'Unknown doctor',
    department: dept ? dept.name : '',
    hospital: doctor ? doctor.hospital : '',
  };
}

function listAppointments({ patientPhone = '', status = '', date = '', doctorId = '' } = {}) {
  let rows = [...store.load().appointments];
  if (patientPhone) rows = rows.filter((a) => a.patientPhone === normalizePhone(patientPhone));
  if (status) rows = rows.filter((a) => a.status === status);
  if (date) rows = rows.filter((a) => a.date === date);
  if (doctorId) rows = rows.filter((a) => a.doctorId === doctorId);
  return rows
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .map(enrich);
}

function getAppointment(id) {
  const appt = store.load().appointments.find((a) => a.id === id);
  if (!appt) throw new HttpError(404, 'Appointment not found');
  return enrich(appt);
}

function bookAppointment(body) {
  const clean = validateBooking(body);
  const doctor = assertSlotFree(clean.doctorId, clean.date, clean.time);
  const patient = findOrCreatePatient({
    name: clean.patientName, phone: clean.patientPhone,
    age: clean.patientAge, gender: clean.patientGender,
  });
  const data = store.load();
  const appointment = {
    id: makeId('apt'),
    serial: serialNo('APT', data.appointments.length),
    doctorId: clean.doctorId,
    patientId: patient.id,
    patientName: clean.patientName,
    patientPhone: clean.patientPhone,
    date: clean.date,
    time: clean.time,
    reason: clean.reason,
    status: 'confirmed',
    fee: doctor.fee,
    createdAt: new Date().toISOString(),
  };
  data.appointments.push(appointment);
  store.save();
  return enrich(appointment);
}

function updateStatus(id, status) {
  const data = store.load();
  const appt = data.appointments.find((a) => a.id === id);
  if (!appt) throw new HttpError(404, 'Appointment not found');
  if (appt.status === 'cancelled' && status !== 'cancelled') {
    throw new HttpError(400, 'A cancelled appointment cannot be changed');
  }
  appt.status = status;
  appt.updatedAt = new Date().toISOString();
  store.save();
  return enrich(appt);
}

function reschedule(id, { date, time }) {
  const data = store.load();
  const appt = data.appointments.find((a) => a.id === id);
  if (!appt) throw new HttpError(404, 'Appointment not found');
  if (appt.status !== 'confirmed') throw new HttpError(400, 'Only confirmed appointments can be rescheduled');
  if (!isValidISODate(date) || date < todayISO()) throw new HttpError(400, 'Pick a valid future date');
  if (!isValidTime(time)) throw new HttpError(400, 'time must be HH:MM (24h)');
  assertSlotFree(appt.doctorId, date, time, id);
  appt.date = date;
  appt.time = time;
  appt.updatedAt = new Date().toISOString();
  store.save();
  return enrich(appt);
}

module.exports = { listAppointments, getAppointment, bookAppointment, updateStatus, reschedule, enrich };
