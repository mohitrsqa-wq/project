import fs from 'fs';
import path from 'path';

class Logger {
  constructor() {
    this.logDir = 'logs';
    this.ensureLogDirectory();
  }

  ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  log(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level: level.toUpperCase(),
      message,
      data: data || {}
    };

    const logString = JSON.stringify(logEntry);
    
    // Console output
    console.log(`[${timestamp}] ${level.toUpperCase()}: ${message}`);
    
    // File output
    const logFile = path.join(this.logDir, `test-${new Date().toDateString().replace(/\s+/g, '-')}.log`);
    fs.appendFileSync(logFile, logString + '\n');
  }

  info(message, data) {
    this.log('info', message, data);
  }

  error(message, data) {
    this.log('error', message, data);
  }

  warn(message, data) {
    this.log('warn', message, data);
  }

  debug(message, data) {
    if (process.env.DEBUG === 'true') {
      this.log('debug', message, data);
    }
  }

  testStart(testName) {
    this.info(`Test started: ${testName}`);
  }

  testEnd(testName, status, duration) {
    this.info(`Test finished: ${testName}`, { status, duration });
  }
}

export default new Logger();