'use strict';
const path = require('path');

const config = {
  port: Number(process.env.PORT || 4000),
  host: process.env.HOST || '0.0.0.0',
  env: process.env.NODE_ENV || 'development',
  dataFile: process.env.DATA_FILE || path.join(__dirname, '..', '..', 'data', 'db.json'),
  tokenSecret: process.env.TOKEN_SECRET || 'medicare-bd-dev-secret-change-me',
  tokenTtlMs: 1000 * 60 * 60 * 12,
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@medicare.bd',
    password: process.env.ADMIN_PASSWORD || 'admin123',
    name: 'Hospital Admin',
  },
  corsOrigin: process.env.CORS_ORIGIN || '*',
};

module.exports = config;
