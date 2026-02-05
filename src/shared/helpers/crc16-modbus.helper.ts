import crc from "crc";

import { envs } from "../infraestructure/config";

export const calculateModbusChecksum = (message: string): string => {
  const pwConfig = envs.RABBITMQ_PASSWORD;

  const noBraces = message.replace(/[{}]/g, "");
  const parts = noBraces.split(",");
  const dataWithoutChecksum = parts.slice(0, -1).join(",");

  const keyString = pwConfig.slice(0, 6).padEnd(6, "0");

  const fullData = dataWithoutChecksum + keyString;

  const crcValue = crc.crc16modbus(fullData);

  return crcValue.toString(16).toUpperCase().padStart(4, "0");
};
