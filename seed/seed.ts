import { initializeApp } from "firebase/app";
import { getFirestore, doc, writeBatch, Timestamp } from "firebase/firestore";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------------------
// Init Firebase (client SDK — no service account needed)
// ---------------------------------------------------------------------------

const firebaseConfig = {
  apiKey: "AIzaSyASS2g_Uc_D5Zqm_nRaGDwku0MT9gL0vXg",
  authDomain: "aiagent-c305e.firebaseapp.com",
  projectId: "aiagent-c305e",
  storageBucket: "aiagent-c305e.firebasestorage.app",
  messagingSenderId: "605540931856",
  appId: "1:605540931856:web:6bab71d49f6fd03ee52d95",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function loadJson<T>(fileName: string): T {
  const raw = readFileSync(resolve(__dirname, "seed-data", fileName), "utf-8");
  return JSON.parse(raw) as T;
}

/** ISO-8601 string regex */
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

/**
 * Recursively converts ISO-8601 date strings to Firestore Timestamps.
 */
function convertDates(obj: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string" && ISO_DATE_RE.test(value)) {
      result[key] = Timestamp.fromDate(new Date(value));
    } else if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      result[key] = convertDates(value as Record<string, unknown>);
    } else {
      result[key] = value;
    }
  }
  return result;
}

interface SeedDoc {
  id: string;
  [key: string]: unknown;
}

/**
 * Write an array of documents to a Firestore collection using batched writes.
 * Max 500 operations per batch.
 */
async function seedCollection(collectionName: string, docs: SeedDoc[]): Promise<void> {
  const BATCH_LIMIT = 500;
  let batch = writeBatch(db);
  let opCount = 0;

  for (const seedDoc of docs) {
    const { id, ...data } = seedDoc;
    const converted = convertDates(data);
    const ref = doc(db, collectionName, id);
    batch.set(ref, converted);
    opCount++;

    if (opCount >= BATCH_LIMIT) {
      await batch.commit();
      console.log(`  Committed batch of ${opCount} docs to ${collectionName}`);
      batch = writeBatch(db);
      opCount = 0;
    }
  }

  if (opCount > 0) {
    await batch.commit();
  }
  console.log(`  Seeded ${docs.length} docs into "${collectionName}"`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  console.log("Starting seed...\n");

  const users = loadJson<SeedDoc[]>("users.json");
  const teams = loadJson<SeedDoc[]>("teams.json");
  const athletes = loadJson<SeedDoc[]>("athletes.json");
  const testSessions = loadJson<SeedDoc[]>("testSessions.json");
  const medicalReports = loadJson<SeedDoc[]>("medicalReports.json");
  const metricDefinitions = loadJson<SeedDoc[]>("metricDefinitions.json");

  await seedCollection("users", users);
  await seedCollection("teams", teams);
  await seedCollection("athletes", athletes);
  await seedCollection("testSessions", testSessions);
  await seedCollection("medicalReports", medicalReports);
  await seedCollection("metricDefinitions", metricDefinitions);

  const total =
    users.length +
    teams.length +
    athletes.length +
    testSessions.length +
    medicalReports.length +
    metricDefinitions.length;

  console.log(`\nSeed complete. ${total} documents written.`);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
