import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  serverTimestamp,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase.ts";
import type { MedicalReport } from "../types/medical.ts";

const COLLECTION = "medicalReports";

export async function getMedicalReportsByAthlete(
  athleteId: string
): Promise<MedicalReport[]> {
  const q = query(
    collection(db, COLLECTION),
    where("athleteId", "==", athleteId),
    orderBy("reportDate", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(
    (d) => ({ ...d.data(), reportId: d.id }) as MedicalReport
  );
}

export async function createMedicalReport(
  data: Omit<MedicalReport, "reportId" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateMedicalReport(
  reportId: string,
  data: Partial<Omit<MedicalReport, "reportId" | "createdAt" | "updatedAt">>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, reportId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}
