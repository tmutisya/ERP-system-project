const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const getTimestamp = () => new Date().toISOString();

const logger = {
  info: (message) => {
    const log = `[${getTimestamp()}] [INFO] ${message}`;
    console.log(log);
    fs.appendFileSync(path.join(logsDir, 'app.log'), log + '\n');
  },

  error: (message) => {
    const log = `[${getTimestamp()}] [ERROR] ${message}`;
    console.error(log);
    fs.appendFileSync(path.join(logsDir, 'error.log'), log + '\n');
  },

  warn: (message) => {
    const log = `[${getTimestamp()}] [WARN] ${message}`;
    console.warn(log);
    fs.appendFileSync(path.join(logsDir, 'app.log'), log + '\n');
  },

  debug: (message) => {
    const log = `[${getTimestamp()}] [DEBUG] ${message}`;
    if (process.env.NODE_ENV === 'development') {
      console.log(log);
    }
    fs.appendFileSync(path.join(logsDir, 'debug.log'), log + '\n');
  },
};

module.exports = logger;
