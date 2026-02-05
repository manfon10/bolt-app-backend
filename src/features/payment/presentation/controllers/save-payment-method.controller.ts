import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { SavePaymentMethodUseCase } from "../../application/use-cases";

export class SavePaymentMethodController implements Controller {
  constructor(private readonly savePaymentMethodUseCase: SavePaymentMethodUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.user!;

      const { token, is_default } = httpRequest.body;

      const location = await this.savePaymentMethodUseCase.execute({
        token,
        is_default,
        user_id: id,
      });

      return HttpHelper.success(location, "Metodo de pago guardado correctamente.", 201);
    } catch (error) {
      httpNext(error);
    }
  }
}
