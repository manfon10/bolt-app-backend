import { type Response, type NextFunction, type Request } from "express";

import { ErrorResponse } from "../../../application/interfaces";
import { AppError, PaymentProviderError } from "../../../domain/errors";

import { HttpCode } from "../http-code";

export class ErrorMiddleware {
  public static handleError = (error: any, _: Request, res: Response<ErrorResponse>, next: NextFunction): void => {
    if (error instanceof AppError) {
      const { message, name, validationErrors } = error;

      const statusCode = error.statusCode || HttpCode.INTERNAL_SERVER_ERROR;

      res.status(statusCode).json({ name, message, validationErrors });
    } else if (error instanceof PaymentProviderError) {
      const { message, name, status } = error;

      res.status(status).json({ name, message });
    } else {
      const name = "InternalServerError";
      const message = "An internal server error occurred";
      const statusCode = HttpCode.INTERNAL_SERVER_ERROR;

      console.log(error);

      res.status(statusCode).json({ name, message });
    }

    next();
  };
}
