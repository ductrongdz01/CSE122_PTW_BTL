import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "DÁN_CỦA_BẠN",
  authDomain: "DÁN_CỦA_BẠN",
  projectId: "DÁN_CỦA_BẠN",
  storageBucket: "DÁN_CỦA_BẠN",
  messagingSenderId: "DÁN_CỦA_BẠN",
  appId: "DÁN_CỦA_BẠN"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);