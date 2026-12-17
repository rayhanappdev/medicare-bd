'use strict';
const { ok, created } = require('../utils/http');
const service = require('../services/patientService');

module.exports = {
  list: (req, res) => ok(res, service.listPatients(req.query)),
  get: (req, res) => ok(res, service.getPatient(req.params.id)),
  create: (req, res) => created(res, service.createPatient(req.body)),
  history: (req, res) => ok(res, service.patientHistory(req.params.id)),
};
