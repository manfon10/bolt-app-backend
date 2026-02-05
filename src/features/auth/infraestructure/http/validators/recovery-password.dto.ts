import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class RecoveryPassword {
  static validate(): ValidationChain[] {
    return [
      check("email")
        .notEmpty()
        .trim()
        .withMessage("El correo es requerido")
        .isEmail()
        .toLowerCase()
        .withMessage("Ingrese un correo valido"),
    ];
  }
}

export const RecoveryPasswordSchema = new ValidatorMiddleware(RecoveryPassword.validate());
