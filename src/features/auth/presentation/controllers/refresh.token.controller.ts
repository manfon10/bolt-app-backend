import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { envs } from "../../../../shared/infraestructure/config";

import { RefreshTokenUseCase } from "../../application/usecases";

export class RefreshTokenController implements Controller {
  constructor(private readonly useCase: RefreshTokenUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const cookieHeader = httpRequest.headers?.cookie;

      if (!cookieHeader) {
        return { statusCode: 403, message: "No se han proporcionado cookies." };
      }

      const refreshToken = cookieHeader
        .split(";")
        .map((c: string) => c.trim())
        .find((c: string) => c.startsWith("refresh_token="))
        ?.split("=")[1];

      if (!refreshToken) {
        return { statusCode: 403, message: "No se ha encontrado ningún token de actualización." };
      }

      const data = await this.useCase.execute(refreshToken);

      return {
        statusCode: 200,
        message: "Sesión refrescada existosamente.",
        body: data,
        cookies: [
          {
            name: "access_token",
            value: data.access_token,
            options: {
              httpOnly: true,
              secure: envs.NODE_ENV === "production",
              sameSite: "none",
              maxAge: 15 * 60 * 1000,
              path: "/",
            },
          },
          {
            name: "refresh_token",
            value: data.refresh_token,
            options: {
              httpOnly: true,
              secure: envs.NODE_ENV === "production",
              sameSite: "none",
              maxAge: 7 * 24 * 60 * 60 * 1000,
              path: "/",
            },
          },
        ],
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
