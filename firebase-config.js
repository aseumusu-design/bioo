import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBjTeiRSuJoeGnpbfRU6TSO_EpMkTb_Pmk",
  authDomain: "bioo-d2474.firebaseapp.com",
  databaseURL: "https://bioo-d2474-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "bioo-d2474",
  storageBucket: "bioo-d2474.firebasestorage.app",
  messagingSenderId: "540781648641",
  appId: "1:540781648641:web:e3c6128db6cd341f42d900",
  measurementId: "G-8ZT0ZJN8F9"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
try { getAnalytics(app); } catch (e) {}
