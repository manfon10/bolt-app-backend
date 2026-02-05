import { Router } from "express";

import {
  makeLoginController,
  makeLoginResendCodeController,
  makeLoginValidateCodeController,
  makeLogoutController,
  makeRefreshTokenController,
  makeRegisterController,
} from "../application/factory";

import { routeAdapter } from "../../../shared/infraestructure/adapters";

import {
  LoginUserSchema,
  RegisterUserSchema,
  ResendCodeRegisterUserSchema,
  ValidateCodeSchema,
} from "../infraestructure/http/validators";

export class AuthRoutes {
  static get routes(): Router {
    const router = Router();

    router.post("/logout", routeAdapter(makeLogoutController()));

    router.post("/login", LoginUserSchema.validate, routeAdapter(makeLoginController()));

    router.post("/register", RegisterUserSchema.validate, routeAdapter(makeRegisterController()));

    router.post("/login/validate-code", ValidateCodeSchema.validate, routeAdapter(makeLoginValidateCodeController()));

    router.post(
      "/login/resend-code",
      ResendCodeRegisterUserSchema.validate,
      routeAdapter(makeLoginResendCodeController())
    );

    router.post("/refresh", routeAdapter(makeRefreshTokenController()));

    return router;
  }
}
