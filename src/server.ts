import express, { Router } from "express";
import http from "http";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { envs, corsAppConfig, logger, stream } from "./shared/infraestructure/config";
import { createConditionalBodyParser, ErrorMiddleware } from "./shared/infraestructure/http/middlewares";

interface Options {
  port: number;
  routes: Router;
  public_path?: string;
}

export class Server {
  private readonly app = express();
  private readonly port: number;
  private readonly publicPath: string;
  private readonly routes: Router;

  public readonly server: http.Server;

  constructor(options: Options) {
    const { port, routes, public_path = "public" } = options;

    this.port = port;
    this.publicPath = public_path;
    this.routes = routes;

    this.server = http.createServer(this.app);
  }

  start() {
    this.listen();

    this.middlewares();

    this.logErrors();
  }

  middlewares() {
    this.app.use(createConditionalBodyParser(["/api/v1/payments/webhook"]));

    this.app.use(cookieParser());

    this.app.use(express.urlencoded({ extended: true }));

    this.app.use(express.static(this.publicPath));

    this.app.use(morgan(`${envs.NODE_ENV !== "production" && "dev"}`, { stream }));

    this.app.use(cors(corsAppConfig));

    this.app.use("/api/v1", this.routes);
  }

  logErrors() {
    this.app.use(ErrorMiddleware.handleError);
  }

  listen() {
    this.server.listen(this.port, () => {
      logger.info(`Server running on port ${this.port}`);
    });
  }
}
