import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!rawServiceAccount) {
  throw new Error("Falta FIREBASE_SERVICE_ACCOUNT_KEY en las variables de entorno.");
}

let serviceAccount: {
  project_id: string;
  client_email: string;
  private_key: string;
};

try {
  serviceAccount = JSON.parse(rawServiceAccount);
} catch {
  throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY no contiene un JSON válido.");
}

const app = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: cert({
        projectId: serviceAccount.project_id,
        clientEmail: serviceAccount.client_email,
        privateKey: serviceAccount.private_key,
      }),
    });

export const adminAuth = getAuth(app);
