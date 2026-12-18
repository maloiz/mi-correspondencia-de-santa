import { Firestore } from "@google-cloud/firestore";

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreClient?: Firestore;
};

/**
 * Devuelve una instancia singleton de Firestore autenticada mediante ADC
 * (sin API keys ni archivos JSON de credenciales).
 */
export function getFirestoreClient(): Firestore {
  if (!globalForFirestore.__firestoreClient) {
    const projectId = process.env.GOOGLE_CLOUD_PROJECT?.trim();
    globalForFirestore.__firestoreClient = projectId
      ? new Firestore({ projectId })
      : new Firestore();
  }
  return globalForFirestore.__firestoreClient;
}
