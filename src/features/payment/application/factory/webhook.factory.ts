import { PaymentDatasourceImpl } from "../../infraestructure/datasources";
import { PaymentRepositoryImpl } from "../../infraestructure/repositories";

import { WebHookController } from "../../presentation/controllers";

import { WebHookUseCase } from "../use-cases";

export const makeWebHookController = (): WebHookController => {
  const paymentDatasource = new PaymentDatasourceImpl();

  const paymentRepository = new PaymentRepositoryImpl(paymentDatasource);

  const useCase = new WebHookUseCase(paymentRepository);

  return new WebHookController(useCase);
};
