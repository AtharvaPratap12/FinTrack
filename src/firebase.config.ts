import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD-YqvxPGfhXyUU7YKnooJ1PWR168pmxQc",
  authDomain: "fintrack-f1a22.firebaseapp.com",
  projectId: "fintrack-f1a22",
  storageBucket: "fintrack-f1a22.firebasestorage.app",
  messagingSenderId: "793352418534",
  appId: "1:793352418534:web:a54736f55be5a95701f727",
  measurementId: "G-DZP915X1JZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

