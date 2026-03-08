import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../config/firebase.ts";
import type { AppUser } from "../types/user.ts";
import { UserRole } from "../config/roles.ts";

const COLLECTION = "users";

export async function getUser(uid: string): Promise<AppUser | null> {
  const snap = await getDoc(doc(db, COLLECTION, uid));
  return snap.exists() ? (snap.data() as AppUser) : null;
}

export async function createUser(
  uid: string,
  data: Pick<AppUser, "email" | "displayName" | "photoUrl">
): Promise<void> {
  await setDoc(doc(db, COLLECTION, uid), {
    uid,
    ...data,
    role: UserRole.ATHLETE,
    teamIds: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateUser(
  uid: string,
  data: Partial<Pick<AppUser, "displayName" | "photoUrl" | "role" | "teamIds" | "athleteId">>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}
