import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase.ts";
import type { Team } from "../types/team.ts";

const COLLECTION = "teams";

export async function getTeam(teamId: string): Promise<Team | null> {
  const snap = await getDoc(doc(db, COLLECTION, teamId));
  return snap.exists() ? ({ ...snap.data(), teamId: snap.id } as Team) : null;
}

export async function getTeams(): Promise<Team[]> {
  const q = query(collection(db, COLLECTION), orderBy("name"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ ...d.data(), teamId: d.id }) as Team);
}

export async function createTeam(
  data: Omit<Team, "teamId" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateTeam(
  teamId: string,
  data: Partial<Omit<Team, "teamId" | "createdAt" | "updatedAt">>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, teamId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTeam(teamId: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, teamId));
}
