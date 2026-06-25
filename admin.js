import { db } from "./firebase-config.js";
import { ref, get, set } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-database.js";

const ADMIN_PIN = "1234"; // Ganti PIN admin di sini sebelum hosting
let links = [];

const $ = id => document.getElementById(id);
const loginBox = $("loginBox");
const adminPanel = $("adminPanel");
const status = $("status");

$("loginBtn").onclick = () => {
  if ($("pinInput").value === ADMIN_PIN) {
    loginBox.classList.add("hidden");
    adminPanel.classList.remove("hidden");
    loadData();
  } else alert("PIN salah!");
};

function renderLinks() {
  const list = $("linkList");
  list.innerHTML = "";
  links.forEach((l, i) => {
    const row = document.createElement("div");
    row.className = "adminLinkItem";
    row.innerHTML = `
      <span>${l.icon || "🔗"} ${l.title}</span>
      <button data-i="${i}">Hapus</button>
    `;
    row.querySelector("button").onclick = () => {
      links.splice(i, 1);
      renderLinks();
    };
    list.appendChild(row);
  });
}

async function loadData() {
  const snap = await get(ref(db, "bio"));
  const d = snap.val() || {};
  $("nameInput").value = d.name || "A2 Project";
  $("bioInput").value = d.bio || "Bio cyberpunk hitam biru.";
  $("avatarInput").value = d.avatar || "";
  $("videoInput").value = d.video || "";
  $("audioInput").value = d.audio || "";
  links = Array.isArray(d.links) ? d.links : [];
  renderLinks();
}

$("addLinkBtn").onclick = () => {
  const title = $("linkTitle").value.trim();
  const icon = $("linkIcon").value.trim() || "🔗";
  const url = $("linkUrl").value.trim();
  if (!title || !url) return alert("Judul dan URL wajib diisi");
  links.push({ title, icon, url });
  $("linkTitle").value = "";
  $("linkIcon").value = "";
  $("linkUrl").value = "";
  renderLinks();
};

$("saveBtn").onclick = async () => {
  status.textContent = "Menyimpan...";
  const data = {
    name: $("nameInput").value.trim(),
    bio: $("bioInput").value.trim(),
    avatar: $("avatarInput").value.trim(),
    video: $("videoInput").value.trim(),
    audio: $("audioInput").value.trim(),
    links
  };
  try {
    await set(ref(db, "bio"), data);
    status.textContent = "✅ Berhasil disimpan ke Firebase!";
  } catch (e) {
    status.textContent = "❌ Gagal simpan. Cek rules Realtime Database kamu.";
    console.error(e);
  }
};
