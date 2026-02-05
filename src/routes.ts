import { Router } from "express";

import { AuthHandler } from "./shared/infraestructure/http/middlewares";

import { PaymentRoutes } from "./features/payment/presentation";
import { AuthRoutes } from "./features/auth/presentation";
import { DeviceRoutes } from "./features/device/presentation";
import { StationRoutes } from "./features/station/presentation";
import { RentalRoutes } from "./features/rental/presentation";

export class AppRoutes {
  static get routes(): Router {
    const router = Router();

    router.use("/payments", PaymentRoutes.routes);

    router.use(AuthHandler.checkApiKey);

    router.use("/auth", AuthRoutes.routes);
    router.use("/devices", DeviceRoutes.routes);
    router.use("/stations", StationRoutes.routes);
    router.use("/rentals", RentalRoutes.routes);

    return router;
  }
}
