const { app, start } = require('./server');

if (require.main === module) {
  start();
}

module.exports = { app, start };
