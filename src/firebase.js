// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA8mC_twWBFs1GvMT0zwpzi6zDkhzYMcwQ",
  authDomain: "sad2025-f7e7a.firebaseapp.com",
  projectId: "sad2025-f7e7a",
  storageBucket: "sad2025-f7e7a.firebasestorage.app",
  messagingSenderId: "64808494221",
  appId: "1:64808494221:web:d77a0e80f0e3428b9c2ec4",
  measurementId: "G-4NSH1HHLZE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const db = getFirestore(app);
