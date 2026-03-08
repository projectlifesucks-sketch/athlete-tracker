import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  writeBatch,
  doc,
} from "firebase/firestore";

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
// Clear seed documents
// ---------------------------------------------------------------------------

const COLLECTIONS = [
  "users",
  "teams",
  "athletes",
  "testSessions",
  "medicalReports",
  "metricDefinitions",
];

async function clearCollection(collectionName: string): Promise<number> {
  const BATCH_LIMIT = 500;
  let totalDeleted = 0;

  const snapshot = await getDocs(collection(db, collectionName));
  const seedDocs = snapshot.docs.filter((d) => d.id.startsWith("seed-"));

  let batch = writeBatch(db);
  let opCount = 0;

  for (const seedDoc of seedDocs) {
    batch.delete(doc(db, collectionName, seedDoc.id));
    opCount++;
    totalDeleted++;

    if (opCount >= BATCH_LIMIT) {
      await batch.commit();
      batch = writeBatch(db);
      opCount = 0;
    }
  }

  if (opCount > 0) {
    await batch.commit();
  }

  return totalDeleted;
}

async function main(): Promise<void> {
  console.log("Clearing seed documents...\n");

  let grandTotal = 0;

  for (const collectionName of COLLECTIONS) {
    const count = await clearCollection(collectionName);
    console.log(`  Deleted ${count} seed docs from "${collectionName}"`);
    grandTotal += count;
  }

  console.log(`\nClear complete. ${grandTotal} documents deleted.`);
}

main().catch((err) => {
  console.error("Clear failed:", err);
  process.exit(1);
});
