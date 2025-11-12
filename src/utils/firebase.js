// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB0AWjVPrE3GNSdygmc65Evf_X-1HmN5uQ",
  authDomain: "netflix-gpt-8dc91.firebaseapp.com",
  projectId: "netflix-gpt-8dc91",
  storageBucket: "netflix-gpt-8dc91.firebasestorage.app",
  messagingSenderId: "387992341803",
  appId: "1:387992341803:web:2946d2072b4524315d896e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
