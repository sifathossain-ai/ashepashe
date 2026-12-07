
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAx2G5VNjtC_OeX3aDXWh7yCOZ_NlJlUyg",
  authDomain: "ashepashe-4ff32.firebaseapp.com",
  projectId: "ashepashe-4ff32",
  storageBucket: "ashepashe-4ff32.firebasestorage.app",
  messagingSenderId: "73238301957",
  appId: "1:73238301957:web:9f955b0e2a244670703b6c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);