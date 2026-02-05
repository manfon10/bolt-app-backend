import { RentalDatasourceImpl } from "../../infraestructure/datasource";
import { RentalRepositoryImpl } from "../../infraestructure/repository";

import { GetAllOrdersByUserController } from "../../presentation/controllers";

import { GetAllOrdersByUserUseCase } from "../usecases";

export const makeGetAllOrderByUserController = (): GetAllOrdersByUserController => {
  const rentalDatasource = new RentalDatasourceImpl();
  const rentalRepository = new RentalRepositoryImpl(rentalDatasource);

  const useCase = new GetAllOrdersByUserUseCase(rentalRepository);

  return new GetAllOrdersByUserController(useCase);
};
