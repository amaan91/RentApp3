import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAgNX7qRZKFLNuJlH5426CccQzrOq2emXQ",
  authDomain: "rentapp-6599d.firebaseapp.com",
  projectId: "rentapp-6599d",
  storageBucket: "rentapp-6599d.firebasestorage.app",
  messagingSenderId: "275151378178",
  appId: "1:275151378178:web:58d3ad5071950f03b8541b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);