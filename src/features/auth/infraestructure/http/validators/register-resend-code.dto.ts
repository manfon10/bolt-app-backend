import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class ResendCodeRegisterUser {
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

export const ResendCodeRegisterUserSchema = new ValidatorMiddleware(ResendCodeRegisterUser.validate());
