// Replace with your Firebase SDK config
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCuwd6KxCEDVDLujCjz1K5dtZbh2NCiKig",
  authDomain: "brainbites-51de4.firebaseapp.com",
  projectId: "brainbites-51de4",
  storageBucket: "brainbites-51de4.firebasestorage.app",
  messagingSenderId: "330334623497",
  appId: "1:330334623497:web:6fad9ff9e670b03c8d65d8"
};

const app = initializeApp(firebaseConfig);
export default app;
