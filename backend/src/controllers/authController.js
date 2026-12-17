'use strict';
const config = require('../config/config');
const { ok, HttpError } = require('../utils/http');
const { requireFields } = require('../utils/validation');
const { issueToken } = require('../middleware/auth');

function login(req, res) {
  requireFields(req.body, ['email', 'password']);
  const { email, password } = req.body;
  if (email !== config.admin.email || password !== config.admin.password) {
    throw new HttpError(401, 'Invalid email or password');
  }
  const user = { email, name: config.admin.name, role: 'admin' };
  ok(res, { token: issueToken(user), user });
}

module.exports = { login };
