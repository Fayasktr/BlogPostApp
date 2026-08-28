import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCpY57qVG2LKIQrQfgIi0_9FQGgP8NAdi8",
  authDomain: "blog-posting-app-react.firebaseapp.com",
  projectId: "blog-posting-app-react",
  storageBucket: "blog-posting-app-react.firebasestorage.app",
  messagingSenderId: "305682072095",
  appId: "1:305682072095:web:acf0a81e9778b00dd68b2a",
  measurementId: "G-W3K86NLMB1"
};


const app = initializeApp(firebaseConfig);

export const db=getFirestore(app);

export const auth = getAuth(app);