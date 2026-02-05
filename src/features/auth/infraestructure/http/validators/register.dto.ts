import { check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class RegisterUser {
  static validate(): ValidationChain[] {
    return [
      check("email")
        .trim()
        .notEmpty()
        .withMessage("El correo es requerido.")
        .isEmail()
        .withMessage("Ingrese un correo válido.")
        .normalizeEmail({
          gmail_remove_dots: false,
          gmail_remove_subaddress: false,
          gmail_convert_googlemaildotcom: false,
        }),

      check("names")
        .trim()
        .notEmpty()
        .withMessage("Los nombres son requeridos.")
        .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/)
        .withMessage("Los nombres solo deben contener letras y espacios.")
        .customSanitizer((value) =>
          value
            .toLowerCase()
            .split(/\s+/)
            .map((v: string) => v.charAt(0).toUpperCase() + v.slice(1))
            .join(" ")
        ),

      check("surnames")
        .trim()
        .notEmpty()
        .withMessage("Los apellidos son requeridos.")
        .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/)
        .withMessage("Los apellidos solo deben contener letras y espacios.")
        .customSanitizer((value) =>
          value
            .toLowerCase()
            .split(/\s+/)
            .map((v: string) => v.charAt(0).toUpperCase() + v.slice(1))
            .join(" ")
        ),
    ];
  }
}

export const RegisterUserSchema = new ValidatorMiddleware(RegisterUser.validate());
