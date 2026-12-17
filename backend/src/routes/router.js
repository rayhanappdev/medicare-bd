'use strict';
const { HttpError, parseQuery } = require('../utils/http');
const { requireAdmin } = require('../middleware/auth');
const auth = require('../controllers/authController');
const doctors = require('../controllers/doctorController');
const appointments = require('../controllers/appointmentController');
const patients = require('../controllers/patientController');
const prescriptions = require('../controllers/prescriptionController');
const stats = require('../controllers/statsController');

// method, pattern, handler, adminOnly
const ROUTES = [
  ['GET', '/api/health', stats.health],
  ['POST', '/api/auth/login', auth.login],
  ['GET', '/api/departments', doctors.departments],
  ['GET', '/api/doctors', doctors.list],
  ['GET', '/api/doctors/:id', doctors.get],
  ['GET', '/api/doctors/:id/slots', doctors.slots],
  ['POST', '/api/doctors', doctors.create, true],
  ['PUT', '/api/doctors/:id', doctors.update, true],
  ['DELETE', '/api/doctors/:id', doctors.remove, true],
  ['GET', '/api/appointments', appointments.list],
  ['GET', '/api/appointments/:id', appointments.get],
  ['POST', '/api/appointments', appointments.book],
  ['PATCH', '/api/appointments/:id/cancel', appointments.cancel],
  ['PATCH', '/api/appointments/:id/reschedule', appointments.reschedule],
  ['PATCH', '/api/appointments/:id/complete', appointments.complete, true],
  ['PATCH', '/api/appointments/:id/no-show', appointments.noShow, true],
  ['GET', '/api/patients', patients.list, true],
  ['GET', '/api/patients/:id', patients.get, true],
  ['GET', '/api/patients/:id/history', patients.history, true],
  ['POST', '/api/patients', patients.create],
  ['GET', '/api/prescriptions', prescriptions.list],
  ['GET', '/api/prescriptions/:id', prescriptions.get],
  ['POST', '/api/prescriptions', prescriptions.create, true],
  ['GET', '/api/stats', stats.stats, true],
];

function match(pattern, pathname) {
  const p = pattern.split('/').filter(Boolean);
  const a = pathname.split('/').filter(Boolean);
  if (p.length !== a.length) return null;
  const params = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(a[i]);
    else if (p[i] !== a[i]) return null;
  }
  return params;
}

async function route(req, res, url) {
  req.query = parseQuery(url);
  for (const [method, pattern, handler, adminOnly] of ROUTES) {
    if (method !== req.method) continue;
    const params = match(pattern, url.pathname);
    if (!params) continue;
    req.params = params;
    if (adminOnly) requireAdmin(req);
    return handler(req, res);
  }
  throw new HttpError(404, `Route not found: ${req.method} ${url.pathname}`);
}

module.exports = { route, ROUTES };
