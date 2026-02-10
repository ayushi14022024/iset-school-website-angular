// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  // apiKey: "AIzaSyDtsEd6stykZWhspqP1ie90NkWS--iKHKQ",
  // authDomain: "carrentaluser-100c6.firebaseapp.com",
  // databaseURL: "https://carrentaluser-100c6-default-rtdb.firebaseio.com",
  // projectId: "carrentaluser-100c6",
  // storageBucket: "carrentaluser-100c6.appspot.com",
  // messagingSenderId: "626454626394",
  // appId: "1:626454626394:web:ed178e23065e83130f1863",
  // measurementId: "G-SLD2EDEKJ1"

  apiKey: "AIzaSyAwGT1TSUe9UKhPhWG5UGSsBbOgvATZztY",
  authDomain: "carrental-3c108.firebaseapp.com",
  projectId: "carrental-3c108",
  storageBucket: "carrental-3c108.appspot.com",
  messagingSenderId: "237670924780",
  appId: "1:237670924780:web:3c25a7153f3a92481000c9",
  measurementId: "G-V6QT79PE8P"
};

// Initialize Firebase

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
