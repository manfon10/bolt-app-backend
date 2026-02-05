export interface BaseEmailData {
  to: string;
  name: string;
}

export interface SendRegisterDto extends BaseEmailData {
  code: string;
}

export interface SendChangePasswordDto extends BaseEmailData {}

export interface SendCodeRegisterDeviceDto extends BaseEmailData {
  code: string;
  device_type: string;
  device_os: string;
  location: string;
}
