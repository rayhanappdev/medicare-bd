'use strict';
const { sendJson, HttpError } = require('../utils/http');

function handleError(res, err) {
  if (err instanceof HttpError) {
    return sendJson(res, err.status, { success: false, error: err.message, details: err.details || null });
  }
  console.error(err);
  return sendJson(res, 500, { success: false, error: 'Internal server error' });
}

module.exports = { handleError };
