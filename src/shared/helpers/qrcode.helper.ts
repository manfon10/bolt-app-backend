import QRCode from "qrcode";

import { envs } from "../infraestructure/config";

export const generateSignedQr = async (stationId: string): Promise<string> => {
  const url = `${envs.APP_FRONT_HOST_URL}/station/${stationId}`;

  const qrDataUrl = await QRCode.toDataURL(url);

  return qrDataUrl;
};
