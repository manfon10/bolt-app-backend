import { Router } from "express";

import { authAdapter, routeAdapter } from "../../../shared/infraestructure/adapters";

import {
  makeCreateRentalController,
  makeGetActiveOrderByUserController,
  makeGetAllOrderByUserController,
  makeGetOrderByIdController,
} from "../application/factory";

export class RentalRoutes {
  static get routes(): Router {
    const router = Router();

    router.use(authAdapter.verifyToken);

    router.post("/create", routeAdapter(makeCreateRentalController()));

    router.get("/orders/active", routeAdapter(makeGetActiveOrderByUserController()));

    router.get("/orders/:id", routeAdapter(makeGetOrderByIdController()));

    router.get("/orders", routeAdapter(makeGetAllOrderByUserController()));

    return router;
  }
}
