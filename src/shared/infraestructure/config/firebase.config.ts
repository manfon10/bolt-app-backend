import * as admin from "firebase-admin";
import { cert, ServiceAccount } from "firebase-admin/app";

import { envs } from "./envs.config";

const firebaseConfig: ServiceAccount = {
  projectId: envs.FIREBASE_PROJECT_ID,
  privateKey: envs.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  clientEmail: envs.FIREBASE_CLIENT_EMAIL,
};

export const firebaseApp = admin.initializeApp({
  credential: cert(firebaseConfig),
});
