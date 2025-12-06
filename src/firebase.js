import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";     // <--- هذا هو الإصلاح
import { getFirestore } from "firebase/firestore"; // <--- وهذا هو الإصلاح

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAoWN1jmkszv0EuyHvgIhWu5ugcUPy4zi0",
  authDomain: "studysync-tasks-95b22.firebaseapp.com",
  projectId: "studysync-tasks-95b22",
  storageBucket: "studysync-tasks-95b22.firebasestorage.app",
  messagingSenderId: "628062814670",
  appId: "1:628062814670:web:b78663a5ec01ce5d4aeb9f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);