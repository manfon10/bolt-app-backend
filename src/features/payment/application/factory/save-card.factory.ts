import { Provider } from "../../../../shared/application/interfaces";
import { envs } from "../../../../shared/infraestructure/config";

import { SaveCardController } from "../../presentation/controllers";

import { SaveCardUseCase } from "../use-cases";

import { PaymentProviderFactory } from "./payment.factory";

export const makeSaveCardController = (): SaveCardController => {
  const paymentProvider = PaymentProviderFactory.getProvider(envs.PAYMENT_PROVIDER as Provider);

  const createStationLocationUse = new SaveCardUseCase(paymentProvider);

  return new SaveCardController(createStationLocationUse);
};
