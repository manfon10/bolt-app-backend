import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class ValidateCode {
  static validate(): ValidationChain[] {
    return [
      check("code")
        .notEmpty()
        .trim()
        .withMessage("El codigo es requerida")
        .isLength({ min: 6, max: 6 })
        .withMessage("El codigo debe tener como mínimo 6 caracteres y un maximo de 6"),
      check("email")
        .notEmpty()
        .withMessage("El email es obligatorio")
        .isString()
        .withMessage("El email debe ser de tipo texto"),
    ];
  }
}

export const ValidateCodeSchema = new ValidatorMiddleware(ValidateCode.validate());
