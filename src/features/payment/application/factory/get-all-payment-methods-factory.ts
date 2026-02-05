import { PaymentMethodDatasourceImpl } from "../../infraestructure/datasources";
import { PaymentMethodRepositoryImpl } from "../../infraestructure/repositories";

import { GetAllPaymentsMethodsController } from "../../presentation/controllers";

import { GetAllPaymentMethodsUseCase } from "../use-cases";

export const makeGetAllPaymentMethodsController = (): GetAllPaymentsMethodsController => {
  const paymentDatasource = new PaymentMethodDatasourceImpl();
  const paymentRepository = new PaymentMethodRepositoryImpl(paymentDatasource);

  const useCase = new GetAllPaymentMethodsUseCase(paymentRepository);

  return new GetAllPaymentsMethodsController(useCase);
};
