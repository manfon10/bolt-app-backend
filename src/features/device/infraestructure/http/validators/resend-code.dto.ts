import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class ResendCode {
  static validate(): ValidationChain[] {
    return [check("device_id").notEmpty().isString().withMessage("El id del dispositivo es requerido.")];
  }
}

export const DeviceResendCodeSchema = new ValidatorMiddleware(ResendCode.validate());
