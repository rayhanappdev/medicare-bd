'use strict';
const { HttpError } = require('../utils/http');
const { requireFields } = require('../utils/validation');

function validatePrescription(body) {
  requireFields(body, ['doctorId', 'patientId', 'diagnosis', 'medicines']);
  if (!Array.isArray(body.medicines) || body.medicines.length === 0) {
    throw new HttpError(400, 'medicines must be a non-empty array');
  }
  const medicines = body.medicines.map((m, i) => {
    if (!m || !m.name) throw new HttpError(400, `medicines[${i}].name is required`);
    return {
      name: String(m.name).trim(),
      dose: m.dose || '1+0+1',
      duration: m.duration || '7 days',
      note: m.note || '',
    };
  });
  return {
    appointmentId: body.appointmentId || null,
    doctorId: body.doctorId,
    patientId: body.patientId,
    diagnosis: String(body.diagnosis).trim(),
    medicines,
    advice: body.advice || '',
  };
}

module.exports = { validatePrescription };
