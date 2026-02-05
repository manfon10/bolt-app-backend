import { Router } from "express";

import { routeAdapter, authAdapter } from "../../../shared/infraestructure/adapters";

import { makeSaveCardController } from "../application/factory/save-card.factory";
import { makeSavePaymentMethodController } from "../application/factory/save-payment-method.factory";
import { makeWebHookController } from "../application/factory/webhook.factory";
import {
  makeDeletePaymentMethodController,
  makeGetAllPaymentMethodsController,
  makeSetDefaultPaymentMethodController,
} from "../application/factory";

export class PaymentRoutes {
  static get routes(): Router {
    const router = Router();

    router.post("/webhook/:provider", routeAdapter(makeWebHookController()));

    router.use(authAdapter.verifyToken);

    router.get("/methods", routeAdapter(makeGetAllPaymentMethodsController()));

    router.post("/card", routeAdapter(makeSaveCardController()));

    router.post("/methods", routeAdapter(makeSavePaymentMethodController()));

    router.post("/methods/default", routeAdapter(makeSavePaymentMethodController()));

    router.patch("/methods/:id/default", routeAdapter(makeSetDefaultPaymentMethodController()));

    router.delete("/methods/:id", routeAdapter(makeDeletePaymentMethodController()));

    return router;
  }
}
