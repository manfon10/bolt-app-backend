import { check, ValidationChain } from "express-validator";

import { StationLocationType } from "../../../../../shared/application/interfaces";
import { ValidatorMiddleware } from "../../../../../shared/infraestructure/http/middlewares";

class CreateStationLocation {
  static validate(): ValidationChain[] {
    return [
      check("name")
        .trim()
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .isLength({ min: 3 })
        .withMessage("El nombre debe tener al menos 3 caracteres"),
      check("address").trim().notEmpty().withMessage("La dirección es obligatoria"),
      check("city").trim().notEmpty().withMessage("La ciudad es obligatoria"),
      check("opening_hours")
        .trim()
        .matches(/^([01]\d|2[0-3]):([0-5]\d) - ([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage("El horario debe estar en el formato HH:MM - HH:MM"),
      check("location_type")
        .trim()
        .isIn(Object.values(StationLocationType))
        .withMessage("El tipo de ubicación no es válido"),
    ];
  }
}

export const CreateStationLocationSchema = new ValidatorMiddleware(CreateStationLocation.validate());
