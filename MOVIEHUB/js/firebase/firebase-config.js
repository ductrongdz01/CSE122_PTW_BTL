import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// const firebaseConfig = {
//   apiKey: "DÁN_CỦA_BẠN",
//   authDomain: "DÁN_CỦA_BẠN",
//   projectId: "DÁN_CỦA_BẠN",
//   storageBucket: "DÁN_CỦA_BẠN",
//   messagingSenderId: "DÁN_CỦA_BẠN",
//   appId: "DÁN_CỦA_BẠN"
// };

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyANuB6Hr78RAPPfyMohs5yejCHKhQcJpnk",
  authDomain: "moviehub-123-82bc5.firebaseapp.com",
  projectId: "moviehub-123-82bc5",
  storageBucket: "moviehub-123-82bc5.firebasestorage.app",
  messagingSenderId: "1022287201350",
  appId: "1:1022287201350:web:39108b8c94f52e4399b647",
  measurementId: "G-KDDS1WHXQL"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);