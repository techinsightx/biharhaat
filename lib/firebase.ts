import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// 🛡️ Build-Safe Guard: Sirf tabhi initialize karo jab valid API key maujood ho
// Ye Vercel static build ke dauran "invalid-api-key" crash ko rokta hai
const isConfigValid = 
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY && 
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY.startsWith("AIza");

const app = isConfigValid
  ? getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp()
  : undefined;

// Agar app undefined hai, to null return karo taaki build crash na ho
export const auth = app ? getAuth(app) : (null as any);
export const db = app ? getFirestore(app) : (null as any);