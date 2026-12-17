'use strict';
const fs = require('fs');
const path = require('path');
const config = require('../config/config');
const { seedData } = require('../config/seed');

class Store {
  constructor(file = config.dataFile) {
    this.file = file;
    this.data = null;
  }

  load() {
    if (this.data) return this.data;
    try {
      const raw = fs.readFileSync(this.file, 'utf8');
      this.data = JSON.parse(raw);
    } catch {
      this.data = seedData();
      this.save();
    }
    return this.data;
  }

  save() {
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.data, null, 2));
    fs.renameSync(tmp, this.file);
  }

  collection(name) {
    return this.load()[name];
  }

  reset() {
    this.data = seedData();
    this.save();
    return this.data;
  }
}

module.exports = new Store();
module.exports.Store = Store;
