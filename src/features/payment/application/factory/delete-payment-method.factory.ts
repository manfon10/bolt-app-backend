import { PaymentMethodDatasourceImpl } from "../../infraestructure/datasources";
import { PaymentMethodRepositoryImpl } from "../../infraestructure/repositories";

import { DeletePaymentMethodController } from "../../presentation/controllers";

import { DeletePaymentMethodUseCase } from "../use-cases";

export const makeDeletePaymentMethodController = (): DeletePaymentMethodController => {
  const paymentDatasource = new PaymentMethodDatasourceImpl();
  const paymentRepository = new PaymentMethodRepositoryImpl(paymentDatasource);

  const useCase = new DeletePaymentMethodUseCase(paymentRepository);

  return new DeletePaymentMethodController(useCase);
};
