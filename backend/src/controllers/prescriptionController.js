'use strict';
const { ok, created } = require('../utils/http');
const service = require('../services/prescriptionService');

module.exports = {
  list: (req, res) => ok(res, service.listPrescriptions(req.query)),
  get: (req, res) => ok(res, service.getPrescription(req.params.id)),
  create: (req, res) => created(res, service.createPrescription(req.body)),
};
