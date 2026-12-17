'use strict';
const { HttpError } = require('../utils/http');
const { requireFields, isBdPhone, normalizePhone } = require('../utils/validation');

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function validatePatient(body) {
  requireFields(body, ['name', 'phone']);
  if (!isBdPhone(body.phone)) throw new HttpError(400, 'Enter a valid Bangladeshi mobile number');
  const age = body.age === undefined ? null : Number(body.age);
  if (age !== null && (!Number.isFinite(age) || age < 0 || age > 130)) {
    throw new HttpError(400, 'age must be between 0 and 130');
  }
  if (body.bloodGroup && !BLOOD_GROUPS.includes(body.bloodGroup)) {
    throw new HttpError(400, `bloodGroup must be one of ${BLOOD_GROUPS.join(', ')}`);
  }
  return {
    name: String(body.name).trim(),
    phone: normalizePhone(body.phone),
    age,
    gender: body.gender || '',
    bloodGroup: body.bloodGroup || '',
    address: body.address || '',
  };
}

module.exports = { validatePatient, BLOOD_GROUPS };
