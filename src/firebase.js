import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAL0jF2MFceDpMA-K1QrtWmQBAFj7VFbms",
  authDomain: "sistema-academico-escola-f4e07.firebaseapp.com",
  projectId: "sistema-academico-escola-f4e07",
  storageBucket: "sistema-academico-escola-f4e07.firebasestorage.app",
  messagingSenderId: "632635194742",
  appId: "1:632635194742:web:36e6572e11c8c3d8c80e57"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);