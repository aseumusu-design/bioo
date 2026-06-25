import { db } from "./firebase-config.js";
import { ref, onValue } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-database.js";

const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const bioEl = document.getElementById("bio");
const linksEl = document.getElementById("links");
const bgVideo = document.getElementById("bgVideo");
const bgAudio = document.getElementById("bgAudio");
const playAudio = document.getElementById("playAudio");

const defaultData = {
  name: "A2 Project",
  bio: "Bio cyberpunk hitam biru, neon, glitch, dan keren.",
  avatar: "https://i.ibb.co/7JvQh4y/avatar.png",
  video: "",
  audio: "",
  links: [
    { title: "WhatsApp", icon: "💬", url: "https://wa.me/6281234567890" },
    { title: "Instagram", icon: "📸", url: "https://instagram.com/" }
  ]
};

function render(data) {
  const d = { ...defaultData, ...(data || {}) };
  avatar.src = d.avatar || defaultData.avatar;
  nameEl.textContent = d.name || defaultData.name;
  bioEl.textContent = d.bio || defaultData.bio;

  if (d.video) {
    bgVideo.src = d.video;
    bgVideo.style.display = "block";
  } else {
    bgVideo.style.display = "none";
  }

  if (d.audio) {
    bgAudio.src = d.audio;
    playAudio.style.display = "inline-block";
  } else {
    playAudio.style.display = "none";
  }

  linksEl.innerHTML = "";
  (d.links || []).forEach(link => {
    const a = document.createElement("a");
    a.className = "linkBtn";
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `<span>${link.icon || "🔗"}</span><b>${link.title || "Link"}</b>`;
    linksEl.appendChild(a);
  });
}

playAudio.addEventListener("click", async () => {
  if (bgAudio.paused) {
    await bgAudio.play();
    playAudio.textContent = "⏸ Musik";
  } else {
    bgAudio.pause();
    playAudio.textContent = "▶ Musik";
  }
});

onValue(ref(db, "bio"), snap => render(snap.val()), () => render(defaultData));
