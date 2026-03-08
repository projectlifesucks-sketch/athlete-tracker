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
import type { Athlete } from "../types/athlete.ts";

const COLLECTION = "athletes";

export async function getAthlete(athleteId: string): Promise<Athlete | null> {
  const snap = await getDoc(doc(db, COLLECTION, athleteId));
  return snap.exists()
    ? ({ ...snap.data(), athleteId: snap.id } as Athlete)
    : null;
}

export async function getAthletesByTeam(teamId: string): Promise<Athlete[]> {
  const q = query(
    collection(db, COLLECTION),
    where("teamIds", "array-contains", teamId),
    orderBy("lastName")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ ...d.data(), athleteId: d.id }) as Athlete);
}

export async function createAthlete(
  data: Omit<Athlete, "athleteId" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateAthlete(
  athleteId: string,
  data: Partial<Omit<Athlete, "athleteId" | "createdAt" | "updatedAt">>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, athleteId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}
