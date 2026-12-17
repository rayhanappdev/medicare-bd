'use strict';
require('./helpers');
const test = require('node:test');
const assert = require('node:assert/strict');
const appointments = require('../src/services/appointmentService');
const { addDays, todayISO, dayNameOf } = require('../src/utils/dates');

function nextWorkingDate() {
  let date = addDays(todayISO(), 3);
  while (dayNameOf(date) === 'Friday') date = addDays(date, 1);
  return date;
}

const base = {
  doctorId: 'doc_sharmin',
  patientName: 'Test Patient',
  patientPhone: '01712345678',
  date: nextWorkingDate(),
  time: '17:00',
  reason: 'Checkup',
};

test('booking creates confirmed appointment with serial and fee', () => {
  const appt = appointments.bookAppointment(base);
  assert.equal(appt.status, 'confirmed');
  assert.match(appt.serial, /^APT-\d+$/);
  assert.equal(appt.fee, 1500);
  assert.equal(appt.doctorName, 'Dr. Sharmin Akter');
});

test('double booking the same slot is rejected with 409', () => {
  assert.throws(
    () => appointments.bookAppointment({ ...base, patientName: 'Other', patientPhone: '01812345678' }),
    (err) => err.status === 409,
  );
});

test('invalid phone and past date are rejected', () => {
  assert.throws(() => appointments.bookAppointment({ ...base, patientPhone: '123', time: '17:30' }), /mobile/);
  assert.throws(() => appointments.bookAppointment({ ...base, date: '2020-01-01', time: '17:30' }), /past/);
});

test('cancel frees the slot again', () => {
  const [mine] = appointments.listAppointments({ patientPhone: base.patientPhone });
  appointments.updateStatus(mine.id, 'cancelled');
  const rebooked = appointments.bookAppointment({ ...base, patientName: 'Second Patient', patientPhone: '01912345678' });
  assert.equal(rebooked.status, 'confirmed');
});

test('reschedule moves a confirmed appointment', () => {
  const [mine] = appointments.listAppointments({ patientPhone: '01912345678', status: 'confirmed' });
  const moved = appointments.reschedule(mine.id, { date: base.date, time: '18:00' });
  assert.equal(moved.time, '18:00');
});
