import { Provider } from "../../../../shared/application/interfaces";
import { envs } from "../../../../shared/infraestructure/config";

import { PaymentProviderFactory } from "../../../payment/application/factory";
import { PaymentDatasourceImpl } from "../../../payment/infraestructure/datasources";
import { PaymentRepositoryImpl } from "../../../payment/infraestructure/repositories";

import { StationDatasourceImpl } from "../../../station/infraestructure/datasources";
import { StationRepositoryImpl } from "../../../station/infraestructure/repositories";
import { StationMessagingService } from "../../../station/infraestructure/services";

import { RentalDatasourceImpl } from "../../infraestructure/datasource";
import { RentalRepositoryImpl } from "../../infraestructure/repository";

import { CreateRentalController } from "../../presentation/controllers";

import { CreateRentalUseCase } from "../usecases";

export const makeCreateRentalController = (): CreateRentalController => {
  const stationDatasource = new StationDatasourceImpl();
  const stationRepository = new StationRepositoryImpl(stationDatasource);

  const rentalDatasource = new RentalDatasourceImpl();
  const rentalRepository = new RentalRepositoryImpl(rentalDatasource);

  const paymentDatasource = new PaymentDatasourceImpl();
  const paymentRepository = new PaymentRepositoryImpl(paymentDatasource);

  const stationMessaging = new StationMessagingService();

  const paymentProvider = PaymentProviderFactory.getProvider(envs.PAYMENT_PROVIDER as Provider);

  const createStationLocationUse = new CreateRentalUseCase(
    stationRepository,
    rentalRepository,
    paymentRepository,
    stationMessaging,
    paymentProvider
  );

  return new CreateRentalController(createStationLocationUse);
};
