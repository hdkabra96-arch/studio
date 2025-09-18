import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "studio-7945787597-46fd5",
  appId: "1:557330391763:web:7e2286f0f837c10164ea26",
  storageBucket: "studio-7945787597-46fd5.firebasestorage.app",
  apiKey: "AIzaSyAQHwB2NI-bK7CMQ8kVDSlpLWBJiJBypLw",
  authDomain: "studio-7945787597-46fd5.firebaseapp.com",
  messagingSenderId: "557330391763",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
