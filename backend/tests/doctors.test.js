'use strict';
require('./helpers');
const test = require('node:test');
const assert = require('node:assert/strict');
const doctors = require('../src/services/doctorService');
const { getSlots } = require('../src/services/slotService');
const { addDays, todayISO, dayNameOf } = require('../src/utils/dates');

test('seed doctors are listed with departments', () => {
  const rows = doctors.listDoctors();
  assert.ok(rows.length >= 10);
  assert.ok(rows[0].department);
});

test('search and department filter work', () => {
  assert.ok(doctors.listDoctors({ search: 'rahim' }).some((d) => d.id === 'doc_rahim'));
  const cardio = doctors.listDoctors({ department: 'dept_cardiology' });
  assert.ok(cardio.length >= 2 && cardio.every((d) => d.departmentId === 'dept_cardiology'));
});

test('fee sorting ascending', () => {
  const rows = doctors.listDoctors({ sort: 'feeAsc' });
  assert.ok(rows[0].fee <= rows[1].fee);
});

test('slots reflect working days', () => {
  let date = addDays(todayISO(), 1);
  while (dayNameOf(date) === 'Friday') date = addDays(date, 1);
  const result = getSlots('doc_rahim', date);
  assert.equal(result.isWorkingDay, true);
  assert.ok(result.slots.some((s) => s.available));
});

test('create + update + delete doctor', () => {
  const created = doctors.createDoctor({
    name: 'Dr. Test', departmentId: 'dept_medicine', hospital: 'Test Hospital', fee: 500,
  });
  assert.equal(doctors.getDoctor(created.id).fee, 500);
  const updated = doctors.updateDoctor(created.id, { fee: 600 });
  assert.equal(updated.fee, 600);
  doctors.deleteDoctor(created.id);
  assert.throws(() => doctors.getDoctor(created.id), /not found/);
});
