// ─── GETINCITY BROADBAND — auth.js ──────────────────────────────────────────

import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { db } from "./firebase.js";
import {
  doc, setDoc, getDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const ADMIN_EMAIL = "admin@getincity.com";

// ─── Customer Signup ─────────────────────────────────────────────────────────
export async function userSignup({ name, email, password, phone, address, pincode }) {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    // Store customer record in Firestore
    await setDoc(doc(db, "customers", cred.user.uid), {
      uid: cred.user.uid,
      name,
      email,
      phone,
      address,
      pincode,
      status: "active",
      plan: null,
      createdAt: serverTimestamp(),
      role: "customer"
    });
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: friendlyError(err.code) };
  }
}

// ─── Customer Login ───────────────────────────────────────────────────────────
export async function userLogin({ email, password }) {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    // Block admin from logging in via customer portal
    if (cred.user.email === ADMIN_EMAIL) {
      await signOut(auth);
      return { success: false, error: "Use the admin panel to sign in." };
    }
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: friendlyError(err.code) };
  }
}

// ─── Admin Login ──────────────────────────────────────────────────────────────
export async function adminLogin({ email, password }) {
  try {
    if (email !== ADMIN_EMAIL) {
      return { success: false, error: "Access denied. Admin credentials required." };
    }
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: friendlyError(err.code) };
  }
}

// ─── Sign Out ─────────────────────────────────────────────────────────────────
export async function logout() {
  await signOut(auth);
}

// ─── Auth State Redirect ──────────────────────────────────────────────────────
export function onLoginRedirect({ adminRedirect, customerRedirect, loginPage } = {}) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      if (user.email === ADMIN_EMAIL) {
        if (adminRedirect) window.location.href = adminRedirect;
      } else {
        if (customerRedirect) window.location.href = customerRedirect;
      }
    } else {
      if (loginPage) window.location.href = loginPage;
    }
  });
}

// ─── Require Admin ────────────────────────────────────────────────────────────
export function requireAdmin(redirectTo = "login.html") {
  return new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, (user) => {
      unsub();
      if (!user || user.email !== ADMIN_EMAIL) {
        window.location.href = redirectTo;
      } else {
        resolve(user);
      }
    });
  });
}

// ─── Require Auth (Customer) ──────────────────────────────────────────────────
export function requireAuth(redirectTo = "login.html") {
  return new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, (user) => {
      unsub();
      if (!user) {
        window.location.href = redirectTo;
      } else {
        resolve(user);
      }
    });
  });
}

// ─── Get Current User ─────────────────────────────────────────────────────────
export function getCurrentUser() {
  return auth.currentUser;
}

// ─── Friendly Error Messages ──────────────────────────────────────────────────
function friendlyError(code) {
  const map = {
    "auth/email-already-in-use": "This email is already registered.",
    "auth/wrong-password": "Incorrect password. Please try again.",
    "auth/user-not-found": "No account found with this email.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed": "Network error. Check your connection.",
    "auth/invalid-credential": "Invalid email or password.",
  };
  return map[code] || "Something went wrong. Please try again.";
}
