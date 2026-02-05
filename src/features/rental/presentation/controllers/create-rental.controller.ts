import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { CreateRentalUseCase } from "../../application/usecases";

export class CreateRentalController implements Controller {
  constructor(private readonly createRentalUseCase: CreateRentalUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const user = httpRequest.user!;

      const { station } = httpRequest.body;

      const rental = await this.createRentalUseCase.execute({ station, user });

      return HttpHelper.success(rental, "Renta creada correctamente.", 201);
    } catch (error: any) {
      httpNext(error);
    }
  }
}
