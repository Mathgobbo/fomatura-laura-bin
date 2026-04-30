import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

import { compressImageFile } from "@/lib/compress-image";
import { db, storage } from "@/lib/firebase";

export type NoteTone = "sand" | "linen" | "stone" | "mist";

export type RecadoVisualMetadata = {
  tone: NoteTone;
  rotation: string;
  accentOffset: string;
};

export type CreateRecadoInput = {
  author: string;
  message: string;
  file?: File;
};

export type RecadoRecord = {
  author: string;
  message: string;
  attachmentName?: string;
  attachmentPath?: string;
  attachmentUrl?: string;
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
  attachmentPath?: string;
  attachmentUrl?: string;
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
    attachmentName: record.attachmentName ?? undefined,
    attachmentPath: record.attachmentPath ?? undefined,
    attachmentUrl: record.attachmentUrl ?? undefined,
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

  const docRef = await addDoc(collection(db, RECADOS_COLLECTION), {
    author: input.author,
    message: input.message,
    createdAt: serverTimestamp(),
    tone: visualMetadata.tone,
    rotation: visualMetadata.rotation,
    accentOffset: visualMetadata.accentOffset,
    attachmentName: null,
    attachmentPath: null,
    attachmentUrl: null,
  });

  if (!input.file) {
    return;
  }

  const attachmentPath = `recados/${docRef.id}/file`;
  const attachmentRef = ref(storage, attachmentPath);
  const compressedFile = await compressImageFile(input.file);

  await uploadBytes(attachmentRef, compressedFile);
  const attachmentUrl = await getDownloadURL(attachmentRef);

  await updateDoc(doc(db, RECADOS_COLLECTION, docRef.id), {
    attachmentName: input.file.name,
    attachmentPath,
    attachmentUrl,
  });
}
