import { db } from "./firebase-config.js";
import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categoryLabel = { creator: "CREATOR", streamer: "STREAMER", valorant: "VALORANT", apex: "APEX" };

function normalizeCategory(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, "-");
}

function applyPlayerFilter(filterValue) {
  const filter = normalizeCategory(filterValue || "all");
  const grid = document.querySelector(".player-grid");
  if (!grid) return;

  grid.querySelectorAll(".player-card").forEach(card => {
    const category = normalizeCategory(card.dataset.category);
    const visible = filter === "all" || category === filter;
    card.hidden = !visible;
    card.style.display = visible ? "" : "none";
  });
}

// Delegation keeps filters functional for both static and Firestore-rendered cards.
document.addEventListener("click", event => {
  const button = event.target.closest(".player-filter .filter-btn");
  if (!button) return;
  event.preventDefault();
  document.querySelectorAll(".player-filter .filter-btn").forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  applyPlayerFilter(button.dataset.filter);
});

async function loadPlayers() {
  const grid = document.querySelector(".player-grid");
  if (!grid) return;
  try {
    const snap = await getDocs(query(collection(db, "players"), where("status", "==", "published")));
    if (snap.empty) {
      const active = document.querySelector(".player-filter .filter-btn.active");
      if (active) applyPlayerFilter(active.dataset.filter);
      return;
    }
    const list = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (Number(a.displayOrder) || 0) - (Number(b.displayOrder) || 0));
    grid.innerHTML = list.map(p => `<a href="player.html?id=${encodeURIComponent(p.id)}" class="player-card" data-category="${esc(normalizeCategory(p.category || "creator"))}" data-name="${esc(p.id)}"><div class="player-image"><img src="${esc(p.image || "player/comingsoon.png")}" alt="${esc(p.name)}" loading="lazy"></div><div class="player-info"><span class="player-role">${esc(p.role || categoryLabel[normalizeCategory(p.category)] || "PLAYER")}</span><h2 class="player-name">${esc(p.name)}</h2></div><div class="player-meta"><div><span>JOINED</span><strong>${esc(p.joined || "—")}</strong></div><div><span>BIRTHDAY</span><strong>${esc(p.birthday || "—")}</strong></div></div></a>`).join("");
    const active = document.querySelector(".player-filter .filter-btn.active");
    if (active) applyPlayerFilter(active.dataset.filter);
  } catch (e) {
    console.error("Players Firestore load failed:", e);
  }
}

loadPlayers();
