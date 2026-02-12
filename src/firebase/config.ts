import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC1KnRgLd4EjYvFuy605LJrR6pTa_fyY_s",
  authDomain: "textile-and-tone-ateiler.firebaseapp.com",
  projectId: "textile-and-tone-ateiler",
  storageBucket: "textile-and-tone-ateiler.firebasestorage.app",
  messagingSenderId: "716378246848",
  appId: "1:716378246848:web:e2eb97d3626cd8ad79a725",
  measurementId: "G-Z5YW1GM5Q4",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
