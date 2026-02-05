import { RentalDatasourceImpl } from "../../infraestructure/datasource";
import { RentalRepositoryImpl } from "../../infraestructure/repository";

import { GetOrderByIdController } from "../../presentation/controllers";

import { GetOrderByIdUseCase } from "../usecases";

export const makeGetOrderByIdController = (): GetOrderByIdController => {
  const rentalDatasource = new RentalDatasourceImpl();
  const rentalRepository = new RentalRepositoryImpl(rentalDatasource);

  const useCase = new GetOrderByIdUseCase(rentalRepository);

  return new GetOrderByIdController(useCase);
};
