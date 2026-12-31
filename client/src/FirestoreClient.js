import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { Client } from "./Client";
import { getAuth } from "firebase/auth";

export function getClientFirestore(app) {
  const db = getFirestore(app);
  const address = import.meta.env.FIRESTORE_EMULATOR_HOST;
  if (import.meta.env.DEV && address) {
    const match = /^([^/:\s]+):(\d+)$/.exec(address);
    if (!match || Number(match[2]) < 1 || Number(match[2]) > 65535) {
      throw new Error("Expected FIRESTORE_EMULATOR_HOST to be host:port");
    }
    connectFirestoreEmulator(db, match[1], Number(match[2]));
  }
  return db;
}

export const firestoreClientFactory = {
  getClient(table) {
    const db = getClientFirestore();
    const auth = getAuth();

    return new Client(table, db, auth);
  },
};
