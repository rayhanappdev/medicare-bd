'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');

// Point the store at a throwaway DB before any service loads it.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'medicare-test-'));
process.env.DATA_FILE = path.join(tmp, 'db.json');

const store = require('../src/models/store');
store.reset();

module.exports = { store };
