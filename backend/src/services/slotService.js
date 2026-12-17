'use strict';
const store = require('../models/store');
const { HttpError } = require('../utils/http');
const { dayNameOf, isValidISODate, formatTime12h } = require('../utils/dates');
const { getDoctor } = require('./doctorService');

function bookedTimes(doctorId, date, exceptAppointmentId = null) {
  return store.load().appointments
    .filter((a) => a.doctorId === doctorId && a.date === date && a.status === 'confirmed' && a.id !== exceptAppointmentId)
    .map((a) => a.time);
}

function getSlots(doctorId, date) {
  if (!isValidISODate(date)) throw new HttpError(400, 'date query must be YYYY-MM-DD');
  const doctor = getDoctor(doctorId);
  const day = dayNameOf(date);
  const taken = new Set(bookedTimes(doctorId, date));
  const isWorkingDay = doctor.days.includes(day);
  return {
    doctorId,
    date,
    day,
    isWorkingDay,
    slots: doctor.slots.map((time) => ({
      time,
      label: formatTime12h(time),
      available: isWorkingDay && !taken.has(time),
    })),
  };
}

function assertSlotFree(doctorId, date, time, exceptAppointmentId = null) {
  const doctor = getDoctor(doctorId);
  if (!doctor.days.includes(dayNameOf(date))) {
    throw new HttpError(400, `${doctor.name} does not see patients on ${dayNameOf(date)}`);
  }
  if (!doctor.slots.includes(time)) {
    throw new HttpError(400, 'Selected time is not in the doctor schedule', { slots: doctor.slots });
  }
  if (bookedTimes(doctorId, date, exceptAppointmentId).includes(time)) {
    throw new HttpError(409, 'This slot is already booked. Please choose another time.');
  }
  return doctor;
}

module.exports = { getSlots, assertSlotFree, bookedTimes };
