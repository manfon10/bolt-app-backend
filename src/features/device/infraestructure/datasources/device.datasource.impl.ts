import { AppError } from "../../../../shared/domain/errors";
import { CodeHelper } from "../../../../shared/helpers";

import UserDevice from "../../../../shared/infraestructure/database/sequelize/models/user-device.model";
import User from "../../../../shared/infraestructure/database/sequelize/models/user.model";

import { RegisterDeviceDto, UpdateDeviceDto } from "../../application/dtos";

import { DeviceDatasource } from "../../domain/datasources";
import { DeviceEntity } from "../../domain/entities";

export class DeviceDatasorceImpl implements DeviceDatasource {
  async delete(id: number): Promise<void> {
    await UserDevice.destroy({ where: { id } });
  }

  async getAllByUser(user_id: number): Promise<DeviceEntity[]> {
    const devices = await UserDevice.findAll({
      attributes: ["id", "device_type", "device_os", "location", "trusted"],
      order: [["trusted", "DESC"]],
      where: { user_id },
    });

    return devices.map(DeviceEntity.fromObject);
  }

  async getById(id: number): Promise<DeviceEntity> {
    const device = await UserDevice.findOne({
      attributes: ["id", "device_id", "device_type", "device_os", "trusted"],
      include: {
        as: "user",
        attributes: ["email", "first_name", "last_name"],
        model: User,
      },
      where: { id },
    });

    if (!device) {
      throw AppError.badRequest("El dispositivo no existe.");
    }

    return DeviceEntity.fromObject(device);
  }

  async getByDeviceId(device_id: string): Promise<DeviceEntity> {
    const device = await UserDevice.findOne({
      attributes: [
        "id",
        "device_id",
        "device_type",
        "device_os",
        "ip_address",
        "location",
        "device_token",
        "trusted",
        "validation_code",
        "next_validation_code_send_at",
      ],
      include: {
        as: "user",
        attributes: ["email", "first_name", "last_name"],
        model: User,
      },
      where: { device_id },
    });

    if (!device) {
      throw AppError.badRequest("El dispositivo no existe.");
    }

    return DeviceEntity.fromObject(device);
  }

  async getTrustedDevice(user_id: number): Promise<DeviceEntity> {
    const device = await UserDevice.findOne({
      attributes: [
        "id",
        "device_id",
        "device_type",
        "device_os",
        "ip_address",
        "location",
        "device_token",
        "trusted",
        "validation_code",
        "next_validation_code_send_at",
      ],
      include: {
        as: "user",
        attributes: ["email", "first_name", "last_name"],
        model: User,
      },
      where: { user_id },
    });

    if (!device) {
      throw AppError.badRequest("El dispositivo no existe.");
    }

    return DeviceEntity.fromObject(device);
  }

  async generateValidationCode(device_id: string): Promise<string> {
    const code = CodeHelper.generateCode(6);

    const now = new Date();

    const nextCode = new Date(now.getTime() + 60 * 1000);

    await UserDevice.update(
      { validation_code: code, trusted: false, next_validation_code_send_at: nextCode },
      { where: { device_id } }
    );

    return code;
  }

  async register(dto: RegisterDeviceDto): Promise<DeviceEntity> {
    const [device, created] = await UserDevice.findOrCreate({
      attributes: ["id"],
      where: { device_id: dto.device_id },
      defaults: dto,
    });

    if (!created) {
      throw AppError.badRequest(`El dispotivo con el ID ${dto.device_id} ya existe.`);
    }

    return await this.getById(device.id);
  }

  async update(id: number, dto: UpdateDeviceDto): Promise<void> {
    await UserDevice.update(dto, { where: { id } });
  }
}
