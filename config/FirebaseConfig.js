// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD8F9VNt9QnPDhZx6RtWBbeOseuuwewHnA",
  authDomain: "fir-auth-530fa.firebaseapp.com",
  projectId: "fir-auth-530fa",
  storageBucket: "fir-auth-530fa.firebasestorage.app",
  messagingSenderId: "555894036777",
  appId: "1:555894036777:web:2fb8affeace74e15eeff38",
  measurementId: "G-8NBJX90MN5"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);