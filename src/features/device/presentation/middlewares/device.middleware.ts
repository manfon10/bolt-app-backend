import { NextFunction, Request, Response } from "express";

import { DeviceRepository } from "../../domain/repositories";

import { NotificationRepository } from "../../../notification/domain/repositories";

import { ValidateDeviceUseCase } from "../../application/usecases";

export class DeviceHandler {
  constructor(
    private readonly deviceRepository: DeviceRepository,
    private readonly notificationRepository: NotificationRepository
  ) {}

  public validateDevice = (req: Request, _res: Response, next: NextFunction) => {
    try {
      const deviceId = req.headers["device-id"] as string;

      new ValidateDeviceUseCase(this.deviceRepository, this.notificationRepository)
        .execute(deviceId)
        .then((result) => result && next());
    } catch (error) {
      next(error);
    }
  };
}
