import crypto from "crypto";

import { envs } from "../infraestructure/config";

export const verifyStripeSignature = (payload: string, sigHeader: string): boolean => {
  if (!sigHeader) return false;

  try {
    const elements = sigHeader.split(",");

    const timestampPair = elements.find((e) => e.startsWith("t="));
    const signaturePair = elements.find((e) => e.startsWith("v1="));

    if (!timestampPair || !signaturePair) return false;

    const timestamp = timestampPair.split("=")[1];
    const signature = signaturePair.split("=")[1];

    const signedPayload = `${timestamp}.${payload}`;

    const hmac = crypto.createHmac("sha256", envs.STRIPE_SECRET_KEY!);

    hmac.update(signedPayload);

    const expectedSignature = hmac.digest("hex");

    return crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature));
  } catch (error) {
    return false;
  }
};
