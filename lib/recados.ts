import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export type NoteTone = "sand" | "linen" | "stone" | "mist";

export type RecadoVisualMetadata = {
  tone: NoteTone;
  rotation: string;
  accentOffset: string;
};

export type CreateRecadoInput = {
  author: string;
  message: string;
  attachmentName?: string;
};

export type RecadoRecord = {
  author: string;
  message: string;
  attachmentName?: string;
  createdAt?: Timestamp | null;
  tone?: NoteTone;
  rotation?: string;
  accentOffset?: string;
};

export type RecadoViewModel = {
  id: string;
  author: string;
  message: string;
  attachmentName?: string;
  createdAt: string;
  tone: NoteTone;
  rotation: string;
  accentOffset: string;
};

const RECADOS_COLLECTION = "recados";

export const noteVariants: RecadoVisualMetadata[] = [
  { tone: "sand", rotation: "-rotate-[1.8deg]", accentOffset: "translate-x-2" },
  {
    tone: "linen",
    rotation: "rotate-[1.4deg]",
    accentOffset: "-translate-x-1",
  },
  {
    tone: "stone",
    rotation: "-rotate-[0.9deg]",
    accentOffset: "translate-x-4",
  },
  { tone: "mist", rotation: "rotate-[2.2deg]", accentOffset: "translate-x-1" },
];

function getFallbackVisualMetadata(index: number): RecadoVisualMetadata {
  return noteVariants[index % noteVariants.length];
}

function normalizeCreatedAt(value?: Timestamp | null) {
  return value?.toDate().toISOString() ?? new Date(0).toISOString();
}

function mapRecordToViewModel(
  id: string,
  record: RecadoRecord,
  index: number,
): RecadoViewModel {
  const fallback = getFallbackVisualMetadata(index);

  return {
    id,
    author: record.author,
    message: record.message,
    attachmentName: record.attachmentName,
    createdAt: normalizeCreatedAt(record.createdAt),
    tone: record.tone ?? fallback.tone,
    rotation: record.rotation ?? fallback.rotation,
    accentOffset: record.accentOffset ?? fallback.accentOffset,
  };
}

export async function listRecados() {
  const recadosQuery = query(
    collection(db, RECADOS_COLLECTION),
    orderBy("createdAt", "desc"),
  );

  const snapshot = await getDocs(recadosQuery);

  return snapshot.docs.map((doc, index) =>
    mapRecordToViewModel(doc.id, doc.data() as RecadoRecord, index),
  );
}

export async function createRecado(
  input: CreateRecadoInput,
  indexHint = 0,
) {
  const visualMetadata = getFallbackVisualMetadata(indexHint);

  await addDoc(collection(db, RECADOS_COLLECTION), {
    author: input.author,
    message: input.message,
    attachmentName: input.attachmentName ?? null,
    createdAt: serverTimestamp(),
    tone: visualMetadata.tone,
    rotation: visualMetadata.rotation,
    accentOffset: visualMetadata.accentOffset,
  });
}
