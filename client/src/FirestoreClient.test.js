import { afterEach, expect, it, vi } from "vitest";
import { connectFirestoreEmulator } from "firebase/firestore";
import { firestoreClientFactory } from "./FirestoreClient";

vi.mock("firebase/auth", () => ({ getAuth: () => ({}) }));
vi.mock("firebase/firestore", () => ({
  getFirestore: vi.fn(() => ({})),
  connectFirestoreEmulator: vi.fn(),
}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

it("connects the client's Firestore instance to the configured emulator", () => {
  vi.stubEnv("FIRESTORE_EMULATOR_HOST", "127.0.0.1:8080");
  const client = firestoreClientFactory.getClient("test");
  expect(connectFirestoreEmulator).toHaveBeenCalledWith(
    client.db,
    "127.0.0.1",
    8080,
  );
});

it("uses the default connection without an emulator host", () => {
  vi.stubEnv("FIRESTORE_EMULATOR_HOST", "");
  firestoreClientFactory.getClient("test");
  expect(connectFirestoreEmulator).not.toHaveBeenCalled();
});

it("ignores the emulator setting outside development", () => {
  vi.stubEnv("DEV", false);
  vi.stubEnv("FIRESTORE_EMULATOR_HOST", "localhost:8080");
  firestoreClientFactory.getClient("test");
  expect(connectFirestoreEmulator).not.toHaveBeenCalled();
});

it("reports invalid settings instead of falling back to live data", () => {
  vi.stubEnv("FIRESTORE_EMULATOR_HOST", "http://localhost:8080");
  expect(() => firestoreClientFactory.getClient("test")).toThrow(
    /FIRESTORE_EMULATOR_HOST/,
  );
});
