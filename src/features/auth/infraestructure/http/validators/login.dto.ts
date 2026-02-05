import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class LoginUser {
  static validate(): ValidationChain[] {
    return [
      check("email")
        .notEmpty()
        .trim()
        .withMessage("El correo es requerido")
        .isEmail()
        .withMessage("Ingrese un correo valido"),
    ];
  }
}

export const LoginUserSchema = new ValidatorMiddleware(LoginUser.validate());
