
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";   
import { getFirestore } from "firebase/firestore"; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAp0f5YQ-RGDdMKEHnKdRAq2C-wtjx0eBQ",
  authDomain: "emsproject20.firebaseapp.com",
  projectId: "emsproject20",
  storageBucket: "emsproject20.firebasestorage.app",
  messagingSenderId: "293896952470",
  appId: "1:293896952470:web:ff434e7c16a6ab6bb880b7"
};

const app = initializeApp(firebaseConfig);



const db = getFirestore(app);

export { app, db };
