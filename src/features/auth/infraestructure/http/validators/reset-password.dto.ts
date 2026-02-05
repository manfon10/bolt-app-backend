import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class ChangePassword {
  static validate(): ValidationChain[] {
    return [
      check("token")
        .notEmpty()
        .withMessage("El token es obligatorio")
        .isString()
        .withMessage("El token debe ser de tipo texto"),
      check("new_password")
        .notEmpty()
        .trim()
        .withMessage("La contraseña es requerida")
        .isLength({ min: 6 })
        .withMessage("La contraseña debe tener como mínimo 6 caracteres")
        .matches(/^(?=.*[A-Z])(?=.*\d).{6,}$/)
        .withMessage("La contraseña debe contener al menos una letra mayúscula y un número"),
    ];
  }
}

export const ResetPasswordSchema = new ValidatorMiddleware(ChangePassword.validate());
