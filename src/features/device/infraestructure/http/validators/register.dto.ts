import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class RegisterDevice {
  static validate(): ValidationChain[] {
    return [
      check("device_id").notEmpty().isString().withMessage("El id del dispositivo es requerido."),
      check("device_type").notEmpty().isString().withMessage("El tipo del dispositivo es requerido."),
      check("device_os").notEmpty().isString().withMessage("El sistema operativo del dispositivo es requerido"),
      check("device_os_version")
        .notEmpty()
        .isString()
        .withMessage("La versión sistema operativo del dispositivo es requerido"),
      check("device_token").notEmpty().isString().withMessage("El token del dispositivo es requerido"),
      check("ip_address").notEmpty().isIP().withMessage("La dirección IP no es válida"),
      check("latitude")
        .notEmpty()
        .isFloat({ min: -90, max: 90 })
        .withMessage("La latitud debe estar entre -90 y 90 grados"),
      check("longitude")
        .notEmpty()
        .isFloat({ min: -180, max: 180 })
        .withMessage("La longitud debe estar entre -180 y 180 grados"),
    ];
  }
}

export const RegisterDeviceSchema = new ValidatorMiddleware(RegisterDevice.validate());
