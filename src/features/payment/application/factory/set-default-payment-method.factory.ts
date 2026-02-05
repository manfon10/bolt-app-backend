import { PaymentMethodDatasourceImpl } from "../../infraestructure/datasources";
import { PaymentMethodRepositoryImpl } from "../../infraestructure/repositories";

import { SetDefaultPaymentMethodController } from "../../presentation/controllers";

import { SetDefaultPaymentMethodUseCase } from "../use-cases";

export const makeSetDefaultPaymentMethodController = (): SetDefaultPaymentMethodController => {
  const paymentDatasource = new PaymentMethodDatasourceImpl();
  const paymentRepository = new PaymentMethodRepositoryImpl(paymentDatasource);

  const useCase = new SetDefaultPaymentMethodUseCase(paymentRepository);

  return new SetDefaultPaymentMethodController(useCase);
};
