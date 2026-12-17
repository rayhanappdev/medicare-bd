'use strict';
const { ok, created } = require('../utils/http');
const service = require('../services/appointmentService');

module.exports = {
  list: (req, res) => ok(res, service.listAppointments(req.query)),
  get: (req, res) => ok(res, service.getAppointment(req.params.id)),
  book: (req, res) => created(res, service.bookAppointment(req.body)),
  cancel: (req, res) => ok(res, service.updateStatus(req.params.id, 'cancelled')),
  complete: (req, res) => ok(res, service.updateStatus(req.params.id, 'completed')),
  noShow: (req, res) => ok(res, service.updateStatus(req.params.id, 'no-show')),
  reschedule: (req, res) => ok(res, service.reschedule(req.params.id, req.body)),
};
