'use strict';
const crypto = require('crypto');
const config = require('../config/config');
const { HttpError } = require('../utils/http');

function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', config.tokenSecret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verify(token) {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', config.tokenSecret).update(body).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function issueToken(user) {
  return sign({ sub: user.email, role: user.role, name: user.name, exp: Date.now() + config.tokenTtlMs });
}

function requireAdmin(req) {
  const header = req.headers.authorization || '';
  const payload = verify(header.replace(/^Bearer\s+/i, ''));
  if (!payload || payload.role !== 'admin') {
    throw new HttpError(401, 'Admin login required for this action');
  }
  req.user = payload;
  return payload;
}

module.exports = { sign, verify, issueToken, requireAdmin };
