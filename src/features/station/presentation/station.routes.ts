import { Router } from "express";

import { routeAdapter, authAdapter } from "../../../shared/infraestructure/adapters";

import { makeGetAllStationsController, makeCreateStationLocationController } from "../application/factory";

import { CreateStationLocationSchema } from "../infraestructure/http/validatos/create-location.dto";

export class StationRoutes {
  static get routes(): Router {
    const router = Router();

    router.get("/", routeAdapter(makeGetAllStationsController()));

    router.use(authAdapter.verifyToken);

    router.delete("/:id");

    router.post(
      "/location/create",
      CreateStationLocationSchema.validate,
      routeAdapter(makeCreateStationLocationController())
    );

    return router;
  }
}
