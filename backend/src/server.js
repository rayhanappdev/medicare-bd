'use strict';
const config = require('./config/config');
const { createApp } = require('./app');
const store = require('./models/store');

store.load();
const server = createApp();
server.listen(config.port, config.host, () => {
  console.log(`MediCare BD running at http://localhost:${config.port}`);
  console.log(`API health: http://localhost:${config.port}/api/health`);
});
