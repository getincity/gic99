// ─── GETINCITY BROADBAND — firestore.js ─────────────────────────────────────

import { db } from "./firebase.js";
import {
  collection, doc, addDoc, setDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, limit,
  where, serverTimestamp, onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ════════════════════════════════════════════════════════════
// INSTALLATION REQUESTS
// ════════════════════════════════════════════════════════════

export async function addInstallationRequest(data) {
  try {
    const ref = await addDoc(collection(db, "installations"), {
      ...data,
      status: "pending",
      createdAt: serverTimestamp()
    });
    return { success: true, id: ref.id };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getInstallRequests() {
  try {
    const q = query(collection(db, "installations"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    return [];
  }
}

export async function updateInstallation(id, data) {
  try {
    await updateDoc(doc(db, "installations", id), {
      ...data, updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteInstallation(id) {
  try {
    await deleteDoc(doc(db, "installations", id));
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ════════════════════════════════════════════════════════════
// CUSTOMERS
// ════════════════════════════════════════════════════════════

export async function getCustomers() {
  try {
    const q = query(collection(db, "customers"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    return [];
  }
}

export async function getCustomer(uid) {
  try {
    const snap = await getDoc(doc(db, "customers", uid));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (err) {
    return null;
  }
}

export async function updateCustomer(id, data) {
  try {
    await updateDoc(doc(db, "customers", id), {
      ...data, updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function addCustomer(data) {
  try {
    const ref = await addDoc(collection(db, "customers"), {
      ...data,
      createdAt: serverTimestamp(),
      status: data.status || "active"
    });
    return { success: true, id: ref.id };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function deleteCustomer(id) {
  try {
    await deleteDoc(doc(db, "customers", id));
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ════════════════════════════════════════════════════════════
// PLANS
// ════════════════════════════════════════════════════════════

export async function savePlan(data, id = null) {
  try {
    if (id) {
      await updateDoc(doc(db, "plans", id), { ...data, updatedAt: serverTimestamp() });
      return { success: true, id };
    } else {
      const ref = await addDoc(collection(db, "plans"), {
        ...data, createdAt: serverTimestamp(), active: true
      });
      return { success: true, id: ref.id };
    }
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getPlans() {
  try {
    const q = query(collection(db, "plans"), orderBy("price", "asc"));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    // Return default plans if Firestore unavailable
    return defaultPlans();
  }
}

export async function deletePlan(id) {
  try {
    await deleteDoc(doc(db, "plans", id));
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

function defaultPlans() {
  return [
    { id: "p1", name: "Starter", speed: "20 Mbps", price: 399, data: "Unlimited", validity: "30 days", active: true },
    { id: "p2", name: "Basic", speed: "40 Mbps", price: 599, data: "Unlimited", validity: "30 days", active: true, popular: false },
    { id: "p3", name: "Smart", speed: "75 Mbps", price: 799, data: "Unlimited", validity: "30 days", active: true, popular: true },
    { id: "p4", name: "Ultra", speed: "150 Mbps", price: 1099, data: "Unlimited", validity: "30 days", active: true },
    { id: "p5", name: "Pro", speed: "300 Mbps", price: 1499, data: "Unlimited", validity: "30 days", active: true },
  ];
}

// ════════════════════════════════════════════════════════════
// OFFERS
// ════════════════════════════════════════════════════════════

export async function saveOffer(data, id = null) {
  try {
    if (id) {
      await updateDoc(doc(db, "offers", id), { ...data, updatedAt: serverTimestamp() });
      return { success: true, id };
    } else {
      const ref = await addDoc(collection(db, "offers"), {
        ...data, createdAt: serverTimestamp(), active: true
      });
      return { success: true, id: ref.id };
    }
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getOffers() {
  try {
    const q = query(collection(db, "offers"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    return [];
  }
}

export async function deleteOffer(id) {
  try {
    await deleteDoc(doc(db, "offers", id));
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ════════════════════════════════════════════════════════════
// GST SETTINGS
// ════════════════════════════════════════════════════════════

export async function saveGST(data) {
  try {
    await setDoc(doc(db, "settings", "gst"), {
      ...data, updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getGST() {
  try {
    const snap = await getDoc(doc(db, "settings", "gst"));
    return snap.exists() ? snap.data() : { rate: 18, enabled: true, hsn: "998422" };
  } catch (err) {
    return { rate: 18, enabled: true, hsn: "998422" };
  }
}

// ════════════════════════════════════════════════════════════
// WEBSITE CONTROLS
// ════════════════════════════════════════════════════════════

export async function saveWebsiteControls(data) {
  try {
    await setDoc(doc(db, "settings", "websiteControls"), {
      ...data, updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getWebsiteControls() {
  try {
    const snap = await getDoc(doc(db, "settings", "websiteControls"));
    return snap.exists() ? snap.data() : defaultControls();
  } catch (err) {
    return defaultControls();
  }
}

function defaultControls() {
  return {
    showPlans: true,
    showOffers: true,
    showCoverage: true,
    showInstallForm: true,
    maintenanceMode: false,
    whatsappNumber: "7028099480",
    supportEmail: "support@getincity.com",
    heroTitle: "Fast. Reliable. Affordable.",
    heroSubtitle: "High-speed broadband for Aurangabad",
  };
}

// ════════════════════════════════════════════════════════════
// PINCODE / COVERAGE
// ════════════════════════════════════════════════════════════

export async function getCoveredPincodes() {
  try {
    const snap = await getDoc(doc(db, "settings", "coverage"));
    return snap.exists() ? snap.data().pincodes || [] : defaultPincodes();
  } catch (err) {
    return defaultPincodes();
  }
}

export async function saveCoverage(pincodes) {
  try {
    await setDoc(doc(db, "settings", "coverage"), {
      pincodes, updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

function defaultPincodes() {
  return ["431001", "431002", "431003", "431004", "431005",
          "431006", "431007", "431008", "431009", "431010"];
}

// ════════════════════════════════════════════════════════════
// INVOICES
// ════════════════════════════════════════════════════════════

export async function saveInvoice(data) {
  try {
    const ref = await addDoc(collection(db, "invoices"), {
      ...data, createdAt: serverTimestamp()
    });
    return { success: true, id: ref.id };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function getInvoices(customerId = null) {
  try {
    let q = customerId
      ? query(collection(db, "invoices"), where("customerId", "==", customerId), orderBy("createdAt", "desc"))
      : query(collection(db, "invoices"), orderBy("createdAt", "desc"), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    return [];
  }
}

// ════════════════════════════════════════════════════════════
// REAL-TIME LISTENERS
// ════════════════════════════════════════════════════════════

export function listenCustomers(callback) {
  const q = query(collection(db, "customers"), orderBy("createdAt", "desc"), limit(50));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

export function listenInstallations(callback) {
  const q = query(collection(db, "installations"), orderBy("createdAt", "desc"), limit(50));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}
