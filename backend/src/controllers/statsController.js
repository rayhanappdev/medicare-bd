'use strict';
const { ok } = require('../utils/http');
const { getStats } = require('../services/statsService');

module.exports = {
  stats: (req, res) => ok(res, getStats()),
  health: (req, res) => ok(res, { status: 'up', service: 'medicare-bd-api', time: new Date().toISOString() }),
};
