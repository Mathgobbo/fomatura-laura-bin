import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCnM79YAYb4RGtqxnmfJf_d3mk7Zo4i1yE",
  authDomain: "formatura-laura.firebaseapp.com",
  projectId: "formatura-laura",
  storageBucket: "formatura-laura.firebasestorage.app",
  messagingSenderId: "748292878625",
  appId: "1:748292878625:web:7393f02927a69518ca0e60",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
