
"use client";

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvEL-TKgRfWrt6mJhiNOFwxiX-so-LlrI",
  authDomain: "carlosmiulove.firebaseapp.com",
  projectId: "carlosmiulove",
  storageBucket: "carlosmiulove.firebasestorage.app",
  messagingSenderId: "1054040301323",
  appId: "1:105404030132:web:3598c097c65dca4bae4c0e",
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
