import path from "path";
import fs from "fs";
import winston from "winston";
import winstonDaily from "winston-daily-rotate-file";

const logDir = path.join(__dirname, "../../logs");

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logFormat = winston.format.printf(({ timestamp, level, message }) => `${timestamp} ${level}: ${message}`);

class Logger {
  private logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: "info",
      format: winston.format.combine(winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), logFormat),
      transports: [
        new winstonDaily({
          level: "debug",
          datePattern: "YYYY-MM-DD",
          dirname: `${logDir}/debug`,
          filename: `%DATE%.log`,
          maxFiles: 30,
          json: false,
          zippedArchive: true,
        }),
        new winstonDaily({
          level: "error",
          datePattern: "YYYY-MM-DD",
          dirname: `${logDir}/error`,
          filename: `%DATE%.log`,
          maxFiles: 30,
          handleExceptions: true,
          json: false,
          zippedArchive: true,
        }),
        new winstonDaily({
          level: "warn",
          datePattern: "YYYY-MM-DD",
          dirname: `${logDir}/warn`,
          filename: `%DATE%.log`,
          maxFiles: 30,
          json: false,
          zippedArchive: true,
        }),
        new winston.transports.File({
          level: "error",
          filename: `${logDir}/exceptions.log`,
          handleExceptions: true,
        }),
      ],
      exceptionHandlers: [
        new winston.transports.File({
          filename: `${logDir}/exceptions.log`,
        }),
      ],
      exitOnError: false,
    });

    this.logger.add(
      new winston.transports.Console({
        format: winston.format.combine(winston.format.colorize(), logFormat),
      })
    );
  }

  public getLogger(): winston.Logger {
    return this.logger;
  }

  public getStream(): { write: (message: string) => void } {
    return {
      write: (message: string) => {
        this.logger.info(message.trim());
      },
    };
  }
}

const loggerInstance = new Logger();
const logger = loggerInstance.getLogger();
const stream = loggerInstance.getStream();

export { logger, stream };
