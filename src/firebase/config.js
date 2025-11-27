import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBlg-uQOdMbtDDqe-oNtG1bqXIZxJYmvys",
  authDomain: "bondup-8d6aa.firebaseapp.com",
  projectId: "bondup-8d6aa",
  storageBucket: "bondup-8d6aa.firebasestorage.app",
  messagingSenderId: "512340039508",
  appId: "1:512340039508:web:d5d9bfc0ec3abd33e31ac1"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
