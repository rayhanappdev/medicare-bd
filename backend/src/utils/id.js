'use strict';
const crypto = require('crypto');

function makeId(prefix) {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}

function serialNo(prefix, count) {
  return `${prefix}-${String(count + 1).padStart(5, '0')}`;
}

module.exports = { makeId, serialNo };
