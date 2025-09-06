// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBi29_nQ-fmmULOtOQxdQz9YmymUxSayTk",
  authDomain: "notesapp-22e0d.firebaseapp.com",
  projectId: "notesapp-22e0d",
  storageBucket: "notesapp-22e0d.firebasestorage.app",
  messagingSenderId: "960014752170",
  appId: "1:960014752170:web:0d03ea46426156291b73d3"
};

// Initialize Firebase
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

// Initialize Firebase Authentication
const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { auth, db };
export { AsyncStorage };
export default app;