import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { CreateStationLocationUse } from "../../application/usecases";

export class CreateStationLocationController implements Controller {
  constructor(private readonly createStationLocationUseCase: CreateStationLocationUse) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { name, address, city, location_type, opening_hours } = httpRequest.body;

      const location = await this.createStationLocationUseCase.execute({
        address,
        city,
        location_type,
        name,
        opening_hours,
      });

      HttpHelper.success(location, "Locación creada correctamente.", 201);
    } catch (error) {
      httpNext(error);
    }
  }
}
