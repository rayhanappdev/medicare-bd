'use strict';
require('./helpers');
const test = require('node:test');
const assert = require('node:assert/strict');
const patients = require('../src/services/patientService');
const prescriptions = require('../src/services/prescriptionService');
const { getStats } = require('../src/services/statsService');
const { issueToken, verify } = require('../src/middleware/auth');

test('patient create rejects duplicate phone', () => {
  const p = patients.createPatient({ name: 'New Patient', phone: '01512345678', age: 40, bloodGroup: 'O+' });
  assert.equal(p.phone, '+8801512345678');
  assert.throws(() => patients.createPatient({ name: 'Dup', phone: '01512345678' }), /already exists/);
});

test('prescription creation enriches names', () => {
  const rx = prescriptions.createPrescription({
    doctorId: 'doc_tanvir', patientId: 'pat_001', diagnosis: 'Viral fever',
    medicines: [{ name: 'Napa 500mg', dose: '1+1+1', duration: '3 days' }],
    advice: 'Rest and drink water',
  });
  assert.match(rx.serial, /^RX-\d+$/);
  assert.equal(rx.patientName, 'Md. Rabbi Rayhan');
});

test('stats totals are consistent', () => {
  const stats = getStats();
  assert.ok(stats.totals.doctors >= 10);
  assert.equal(stats.byDepartment.length, 8);
  assert.equal(stats.next7Days.length, 7);
  assert.ok(stats.totals.revenueBdt > 0);
});

test('auth token round-trips and rejects tampering', () => {
  const token = issueToken({ email: 'admin@medicare.bd', role: 'admin', name: 'Admin' });
  assert.equal(verify(token).role, 'admin');
  assert.equal(verify(`${token}x`), null);
});
