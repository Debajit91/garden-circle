// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDo1lowcRosqwHyyXBZv9-BUV990wo02GQ",
  authDomain: "gardencircle2025.firebaseapp.com",
  projectId: "gardencircle2025",
  storageBucket: "gardencircle2025.firebasestorage.app",
  messagingSenderId: "597535672407",
  appId: "1:597535672407:web:38f3a0bd08b65c0e6f3b12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app