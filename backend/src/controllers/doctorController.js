'use strict';
const { ok, created } = require('../utils/http');
const service = require('../services/doctorService');
const { getSlots } = require('../services/slotService');
const { todayISO } = require('../utils/dates');

module.exports = {
  list: (req, res) => ok(res, service.listDoctors(req.query)),
  get: (req, res) => ok(res, service.getDoctor(req.params.id)),
  create: (req, res) => created(res, service.createDoctor(req.body)),
  update: (req, res) => ok(res, service.updateDoctor(req.params.id, req.body)),
  remove: (req, res) => ok(res, service.deleteDoctor(req.params.id)),
  slots: (req, res) => ok(res, getSlots(req.params.id, req.query.date || todayISO())),
  departments: (req, res) => ok(res, service.listDepartments()),
};
