import { NextFunction, Request, Response } from "express";

import { envs } from "../../config";

import { UserRepository } from "../../../../features/user/domain/repositories";
import { AuthService } from "../../../../features/auth/infraestructure/services";

import { AppError } from "../../../domain/errors";

import { CustomRequest } from "../../../application/interfaces";

export class AuthHandler {
  constructor(private readonly userRepository: UserRepository, private readonly authService: AuthService) {}

  static checkApiKey(req: Request, _res: Response, next: NextFunction) {
    const apiKey = req.headers["api-key"];

    if (apiKey === envs.APP_API_KEY) {
      next();
    } else {
      next(AppError.unauthorized("El Api Key es requerido."));
    }
  }

  public verifyToken = async (req: CustomRequest, _res: Response, next: NextFunction) => {
    let token: string | null = "";

    if (req.cookies?.access_token) {
      token = req.cookies.access_token;
    }

    try {
      if (!token) return next(AppError.unauthorized("El token es requerido."));

      const decodedToken = this.authService.verifyToken(token);

      const user = await this.userRepository.findById(decodedToken.id);

      req.user = user;

      next();
    } catch (error) {
      next(AppError.unauthorized(error as string));
    }
  };
}
