import { RentalDatasourceImpl } from "../../infraestructure/datasource";
import { RentalRepositoryImpl } from "../../infraestructure/repository";

import { GetActiveOrderByUserController } from "../../presentation/controllers";

import { GetActiveOrderByUserUseCase } from "../usecases";

export const makeGetActiveOrderByUserController = (): GetActiveOrderByUserController => {
  const rentalDatasource = new RentalDatasourceImpl();
  const rentalRepository = new RentalRepositoryImpl(rentalDatasource);

  const useCase = new GetActiveOrderByUserUseCase(rentalRepository);

  return new GetActiveOrderByUserController(useCase);
};
