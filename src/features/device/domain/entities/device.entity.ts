import { UserEntity } from "../../../user/domain/entities";

export class DeviceEntity {
  constructor(
    public id: number,
    public device_id: string,
    public device_type: string,
    public device_os: string,
    public device_os_version: string,
    public latitude: string,
    public longitude: string,
    public ip_address: string,
    public location: string,
    public device_token: string,
    public trusted: boolean,
    public user: UserEntity,
    public next_validation_code_send_at: Date,
    public validation_code: string
  ) {}

  static fromObject(object: { [key: string]: any }): DeviceEntity {
    const {
      id,
      device_id,
      device_type,
      device_os,
      device_os_version,
      latitude,
      longitude,
      ip_address,
      location,
      device_token,
      trusted,
      user,
      next_validation_code_send_at,
      validation_code,
    } = object;

    return new DeviceEntity(
      id,
      device_id,
      device_type,
      device_os,
      device_os_version,
      latitude,
      longitude,
      ip_address,
      location,
      device_token,
      trusted,
      user,
      next_validation_code_send_at,
      validation_code
    );
  }
}
