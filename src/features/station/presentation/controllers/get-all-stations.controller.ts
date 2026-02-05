import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { GetAllStationsUseCase } from "../../application/usecases";

export class GetAllStationsController implements Controller {
  constructor(private readonly getAllStationsUseCase: GetAllStationsUseCase) {}

  async handle(_httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const stations = await this.getAllStationsUseCase.execute();

      return HttpHelper.success(stations, "Estaciones obtenidas correctamente.", 200);
    } catch (error) {
      httpNext(error);
    }
  }
}
