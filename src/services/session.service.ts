import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  serverTimestamp,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase.ts";
import type { TestSession } from "../types/session.ts";

const COLLECTION = "testSessions";

export async function getSession(
  sessionId: string
): Promise<TestSession | null> {
  const snap = await getDoc(doc(db, COLLECTION, sessionId));
  return snap.exists()
    ? ({ ...snap.data(), sessionId: snap.id } as TestSession)
    : null;
}

export async function getSessionsByAthlete(
  athleteId: string
): Promise<TestSession[]> {
  const q = query(
    collection(db, COLLECTION),
    where("athleteId", "==", athleteId),
    orderBy("sessionDate", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(
    (d) => ({ ...d.data(), sessionId: d.id }) as TestSession
  );
}

export async function getSessionsByTeam(
  teamId: string
): Promise<TestSession[]> {
  const q = query(
    collection(db, COLLECTION),
    where("teamId", "==", teamId),
    orderBy("sessionDate", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(
    (d) => ({ ...d.data(), sessionId: d.id }) as TestSession
  );
}

export async function createSession(
  data: Omit<TestSession, "sessionId" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateSession(
  sessionId: string,
  data: Partial<Omit<TestSession, "sessionId" | "createdAt" | "updatedAt">>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, sessionId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}
