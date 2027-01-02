import { db } from "./firebase-config.js";
import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categoryLabel = {creator:"CREATOR",streamer:"STREAMER",valorant:"VALORANT",apex:"APEX"};
async function loadPlayers(){
 const grid=document.querySelector(".player-grid"); if(!grid)return;
 try{
  const snap=await getDocs(query(collection(db,"players"),where("status","==","published")));
  if(snap.empty)return;
  const list=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(Number(a.displayOrder)||0)-(Number(b.displayOrder)||0));
  grid.innerHTML=list.map(p=>`<a href="player.html?id=${encodeURIComponent(p.id)}" class="player-card" data-category="${esc(String(p.category||"creator").trim().toLowerCase())}" data-name="${esc(p.id)}"><div class="player-image"><img src="${esc(p.image||"player/comingsoon.png")}" alt="${esc(p.name)}" loading="lazy"></div><div class="player-info"><span class="player-role">${esc(p.role||categoryLabel[p.category]||"PLAYER")}</span><h2 class="player-name">${esc(p.name)}</h2></div><div class="player-meta"><div><span>JOINED</span><strong>${esc(p.joined||"—")}</strong></div><div><span>BIRTHDAY</span><strong>${esc(p.birthday||"—")}</strong></div></div></a>`).join("");
  // Re-apply the selected filter after Firestore replaces the static roster.
  const activeButton = document.querySelector(".player-filter .filter-btn.active")
    || document.querySelector('.player-filter .filter-btn[data-filter="all"]');
  if (activeButton && typeof window.applyPlayerFilter === "function") {
    window.applyPlayerFilter(activeButton);
  } else {
    const activeFilter = String(activeButton?.dataset.filter || "all").trim().toLowerCase();
    grid.querySelectorAll(".player-card").forEach((card, index) => {
      const category = String(card.dataset.category || "").trim().toLowerCase();
      const visible = activeFilter === "all" || category === activeFilter;
      card.hidden = !visible;
      if (visible) requestAnimationFrame(() => card.classList.add("is-visible"));
    });
  }
  if (window.observePlayerCards) window.observePlayerCards();
 }catch(e){console.error("Players Firestore load failed:",e);}
}
loadPlayers();
