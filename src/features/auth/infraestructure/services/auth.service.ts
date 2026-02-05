import jwt, { JwtPayload } from "jsonwebtoken";
import { compareSync, hash } from "bcrypt";

import { envs } from "../../../../shared/infraestructure/config";

import { AppError } from "../../../../shared/domain/errors";

import { IValidateCodeDto, SignTokenDto } from "../../application/dtos";

interface expirationTokenOutput {
  renew: boolean;
  timeRemaining: number;
}
export class AuthService {
  validateLoginCode({ code, login_code }: IValidateCodeDto): boolean {
    return login_code === code;
  }

  verifyToken(token: string): SignTokenDto {
    return jwt.verify(token, envs.JWT_SECRET) as SignTokenDto;
  }

  async hashPassword(password: string): Promise<string> {
    return await hash(password, 10);
  }

  comparePassword(password: string, hash: string): boolean {
    return compareSync(password, hash);
  }

  userToken(id: number): string {
    const token = jwt.sign({ id }, envs.JWT_SECRET, {
      expiresIn: envs.JWT_EMAIL_EXPIRES,
    });

    return token;
  }

  signAccessToken({ id }: SignTokenDto): string {
    const token = jwt.sign({ id }, envs.JWT_SECRET, {
      expiresIn: envs.JWT_ACCESS_EXPIRES,
    });

    return token;
  }

  signRefreshToken({ id }: SignTokenDto): string {
    const token = jwt.sign({ id }, envs.JWT_SECRET, {
      expiresIn: envs.JWT_REFRESH_EXPIRES,
    });

    return token;
  }

  isTokenWithinExpirationThreshold(expirationTime: number): expirationTokenOutput {
    const TOKEN_EXPIRATION = 5 * 60;
    const TOKEN_TOLERANCE = 15 * 60;

    const currentTimeInSeconds = Math.floor(Date.now() / 1000);

    const timeRemaining = expirationTime - currentTimeInSeconds;

    if (timeRemaining > TOKEN_EXPIRATION) {
      return { renew: false, timeRemaining };
    }

    if (timeRemaining <= 0 && Math.abs(timeRemaining) <= TOKEN_TOLERANCE) {
      return { renew: true, timeRemaining };
    }

    return { renew: false, timeRemaining };
  }

  refreshToken(tokenRefresh: string): string {
    const decoded = jwt.decode(tokenRefresh, { complete: true });

    if (!decoded) throw AppError.unauthorized("Token invalido.");

    const { exp } = decoded.payload as JwtPayload & SignTokenDto;

    const { renew, timeRemaining } = this.isTokenWithinExpirationThreshold(exp!);

    if (renew) {
      try {
        const payload = jwt.verify(tokenRefresh, envs.JWT_SECRET, {
          ignoreExpiration: true,
        }) as SignTokenDto;

        return this.signAccessToken({
          id: payload.id,
        });
      } catch (error) {
        throw AppError.unauthorized("Token expirado, redirigir al login.");
      }
    }

    if (timeRemaining > 0) {
      return tokenRefresh;
    }

    throw AppError.unauthorized("Token expirado, redirigir al login.");
  }
}
