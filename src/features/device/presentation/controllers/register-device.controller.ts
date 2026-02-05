import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";

import { RegisterDeviceUseCase } from "../../application/usecases";

export class RegisterDeviceController implements Controller {
  constructor(private readonly useCase: RegisterDeviceUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.user!;

      const { device_id, device_type, device_os, device_os_version, ip_address, device_token, latitude, longitude } =
        httpRequest.body;

      const device = await this.useCase.execute({
        device_id,
        device_os,
        device_os_version,
        device_token,
        device_type,
        ip_address,
        latitude,
        longitude,
        user_id: +id,
      });

      return {
        message: "Dispotivo registrado correctamente.",
        statusCode: 201,
        body: device,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
