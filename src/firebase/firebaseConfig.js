// Firebase configuration and initialization
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSrlPBIp8nI5HiQ3DcUr1HAiy7QDMMYDc",
  authDomain: "find-question-page-6cb83.firebaseapp.com",
  projectId: "find-question-page-6cb83",
  storageBucket: "find-question-page-6cb83.firebasestorage.app",
  messagingSenderId: "180278423928",
  appId: "1:180278423928:web:7cd00f945a12a65f6e988d",
  measurementId: "G-L53591Z8TC"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firebase services for the app
export const db = getFirestore(app);
export const storage = getStorage(app);

// Initialize Analytics (browser only)
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}
export { analytics };

// Development logging
console.log('Firebase initialized successfully');

export default app;
