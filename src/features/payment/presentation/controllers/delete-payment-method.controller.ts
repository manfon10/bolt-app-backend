import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { DeletePaymentMethodUseCase } from "../../application/use-cases";

export class DeletePaymentMethodController implements Controller {
  constructor(private readonly useCase: DeletePaymentMethodUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      await this.useCase.execute(id);

      return HttpHelper.success({}, "Metodo de pago eliminado correctamente.", 201);
    } catch (error) {
      httpNext(error);
    }
  }
}
