import { Provider } from "../../../../shared/application/interfaces";
import { envs } from "../../../../shared/infraestructure/config";

import { UserDatasourceImpl, UserRepositoryImpl } from "../../../user/infraestructure";

import { PaymentMethodDatasourceImpl } from "../../infraestructure/datasources";
import { PaymentMethodRepositoryImpl } from "../../infraestructure/repositories";

import { SavePaymentMethodController } from "../../presentation/controllers";

import { SavePaymentMethodUseCase } from "../use-cases";

import { PaymentProviderFactory } from "./payment.factory";

export const makeSavePaymentMethodController = (): SavePaymentMethodController => {
  const paymentProvider = PaymentProviderFactory.getProvider(envs.PAYMENT_PROVIDER as Provider);

  const paymentDatasource = new PaymentMethodDatasourceImpl();
  const paymentRepository = new PaymentMethodRepositoryImpl(paymentDatasource);

  const userDatasource = new UserDatasourceImpl();
  const userRepository = new UserRepositoryImpl(userDatasource);

  const useCase = new SavePaymentMethodUseCase(paymentProvider, paymentRepository, userRepository);

  return new SavePaymentMethodController(useCase);
};
