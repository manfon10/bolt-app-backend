import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { SaveCardUseCase } from "../../application/use-cases";

export class SaveCardController implements Controller {
  constructor(private readonly saveCardUseCase: SaveCardUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { card_number, expiration_month, expiration_year, security_code } = httpRequest.body;

      const location = await this.saveCardUseCase.execute({
        card_number,
        expiration_month,
        expiration_year,
        security_code,
      });

      return HttpHelper.success(location, "Tarjeta guardada correctamente.", 201);
    } catch (error) {
      httpNext(error);
    }
  }
}
