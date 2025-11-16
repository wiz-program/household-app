// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDQNVyKs0n0ZypYNwLj6dZ9S7PZxfEi1ZE",
  authDomain: "householdtypescript-80934.firebaseapp.com",
  projectId: "householdtypescript-80934",
  storageBucket: "householdtypescript-80934.firebasestorage.app",
  messagingSenderId: "312832820523",
  appId: "1:312832820523:web:4ff9413e3c43830744f16e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };