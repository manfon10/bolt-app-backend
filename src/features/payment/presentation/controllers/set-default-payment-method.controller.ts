import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { SetDefaultPaymentMethodUseCase } from "../../application/use-cases";

export class SetDefaultPaymentMethodController implements Controller {
  constructor(private readonly useCase: SetDefaultPaymentMethodUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id: user_id } = httpRequest.user!;

      const { id } = httpRequest.params;

      await this.useCase.execute(id, user_id);

      return HttpHelper.success({}, "Metodo de pago solicitado como predeterminado.", 200);
    } catch (error) {
      httpNext(error);
    }
  }
}
