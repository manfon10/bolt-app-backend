import { Router } from "express";

import { authAdapter, routeAdapter } from "../../../shared/infraestructure/adapters";

import { ValidateCodeSchema } from "../../auth/infraestructure/http/validators";

import {
  makeGetAllDevicesUserController,
  makeDeleteDeviceController,
  makeRegisterDeviceController,
  makeValidateCodeController,
  makeResendCodeController,
} from "../application/factory";

import { DeviceResendCodeSchema, RegisterDeviceSchema } from "../infraestructure/http/validators";

export class DeviceRoutes {
  static get routes(): Router {
    const router = Router();

    router.use(authAdapter.verifyToken);

    router.get("/me", routeAdapter(makeGetAllDevicesUserController()));

    router.delete("/:id", routeAdapter(makeDeleteDeviceController()));

    router.post("/register", RegisterDeviceSchema.validate, routeAdapter(makeRegisterDeviceController()));

    router.post("/validate-code", ValidateCodeSchema.validate, routeAdapter(makeValidateCodeController()));

    router.post("/resend-code", DeviceResendCodeSchema.validate, routeAdapter(makeResendCodeController()));

    return router;
  }
}
