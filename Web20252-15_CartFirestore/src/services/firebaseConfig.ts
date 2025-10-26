import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAFSSy13TJjl61Y8L3OpmY2UdCS2hT6g1E",
  authDomain: "labcarrito.firebaseapp.com",
  projectId: "labcarrito",
  storageBucket: "labcarrito.firebasestorage.app",
  messagingSenderId: "639592267269",
  appId: "1:639592267269:web:d56342059b5bcef93ae66c",
  measurementId: "G-M0KPXWQT19"
};

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, { experimentalForceLongPolling: true });
