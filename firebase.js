// ─── GETINCITY BROADBAND — Firebase Configuration ───────────────────────────
// Uses Firebase CDN (no build tools required)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAsloVpyi_BGbsyCaJMsC5wgdr6OP2lnCc",
  authDomain: "getincity-broadband.firebaseapp.com",
  projectId: "getincity-broadband",
  storageBucket: "getincity-broadband.firebasestorage.app",
  messagingSenderId: "229100419221",
  appId: "1:229100419221:web:d2a7419ed86935b878c39c",
  measurementId: "G-95PTP0J1RS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
