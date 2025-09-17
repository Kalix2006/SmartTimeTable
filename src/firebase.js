import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
   apiKey: "AIzaSyDvrStStVBBSZ6GO5LdD-sHOWpNHTxqB38",

  authDomain: "smarttimetable-d8989.firebaseapp.com",

  projectId: "smarttimetable-d8989",

  storageBucket: "smarttimetable-d8989.firebasestorage.app",

  messagingSenderId: "838129869544",

  appId: "1:838129869544:web:6b1fb91495bc785bba9f5d",

  measurementId: "G-LFJXJSSQV8"

};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

