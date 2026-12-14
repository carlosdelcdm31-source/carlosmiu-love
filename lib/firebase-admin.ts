
import "server-only";

import {
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const rawServiceAccount =
  process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!rawServiceAccount) {
  throw new Error(
    "Falta FIREBASE_SERVICE_ACCOUNT_KEY en Vercel."
  );
}

let serviceAccount: {
  project_id: string;
  client_email: string;
  private_key: string;
};

try {
  serviceAccount = JSON.parse(rawServiceAccount);
} catch {
  throw new Error(
    "FIREBASE_SERVICE_ACCOUNT_KEY no contiene un JSON válido."
  );
}

const privateKey = serviceAccount.private_key
  .replace(/\\n/g, "\n")
  .replace(/\r\n/g, "\n")
  .trim();

if (
  !serviceAccount.project_id ||
  !serviceAccount.client_email ||
  !privateKey.includes("-----BEGIN PRIVATE KEY-----") ||
  !privateKey.includes("-----END PRIVATE KEY-----")
) {
  throw new Error(
    "La cuenta de servicio de Firebase está incompleta o tiene una clave privada incorrecta."
  );
}

const app =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        credential: cert({
          projectId: serviceAccount.project_id,
          clientEmail: serviceAccount.client_email,
          privateKey,
        }),
      });

export const adminAuth = getAuth(app);
export const adminDb = getFirestore(app);
