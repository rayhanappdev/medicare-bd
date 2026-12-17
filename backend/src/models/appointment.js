'use strict';
const { HttpError } = require('../utils/http');
const { requireFields, isBdPhone, normalizePhone } = require('../utils/validation');
const { isValidISODate, isValidTime, todayISO } = require('../utils/dates');

const STATUSES = ['confirmed', 'completed', 'cancelled', 'no-show'];

function validateBooking(body) {
  requireFields(body, ['doctorId', 'patientName', 'patientPhone', 'date', 'time']);
  if (!isBdPhone(body.patientPhone)) throw new HttpError(400, 'Enter a valid Bangladeshi mobile number');
  if (!isValidISODate(body.date)) throw new HttpError(400, 'date must be YYYY-MM-DD');
  if (body.date < todayISO()) throw new HttpError(400, 'Cannot book an appointment in the past');
  if (!isValidTime(body.time)) throw new HttpError(400, 'time must be HH:MM (24h)');
  return {
    doctorId: body.doctorId,
    patientName: String(body.patientName).trim(),
    patientPhone: normalizePhone(body.patientPhone),
    patientAge: body.patientAge === undefined ? null : Number(body.patientAge),
    patientGender: body.patientGender || '',
    date: body.date,
    time: body.time,
    reason: String(body.reason || 'General consultation').trim(),
  };
}

module.exports = { validateBooking, STATUSES };
