export interface RegisterDeviceDto {
  device_id: string;
  device_type: string;
  device_os: string;
  device_os_version: string;
  device_token: string;
  ip_address: string;
  latitude: string;
  longitude: string;
  user_id: number;
  validation_code: string | null;
  location: string;
  next_validation_code_send_at: Date | null;
  trusted: boolean;
}

export type RegisterDeviceWithoutValidationDto = Omit<
  RegisterDeviceDto,
  "validation_code" | "location" | "next_validation_code_send_at" | "trusted"
>;
