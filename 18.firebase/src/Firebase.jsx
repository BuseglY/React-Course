import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
    apiKey: "AIzaSyCXe1ke3OcwAEZ4QRUdIuhmt5AJVo3wyNY",
    authDomain: "fir-education-dfe4a.firebaseapp.com",
    projectId: "fir-education-dfe4a",
    storageBucket: "fir-education-dfe4a.firebasestorage.app",
    messagingSenderId: "520306166604",
    appId: "1:520306166604:web:669b0d76bc42fb4cc11de9"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);