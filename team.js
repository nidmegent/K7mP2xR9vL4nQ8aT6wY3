/*==================================================

NIDMEGENT TEAM PAGE

==================================================*/

gsap.registerPlugin(ScrollTrigger);

/*==================================================

LOADER

==================================================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (!loader) return;

    const tl = gsap.timeline();

    tl.to(".loader__text", {

        opacity: 0,

        y: -40,

        duration: .8,

        ease: "power3.out"

    })

    .to(loader, {

        opacity: 0,

        duration: .6

    })

    .set(loader, {

        display: "none"

    });

});


/*==================================================

HEADER

==================================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add("active");

    } else {

        header.classList.remove("active");

    }

});


/*==================================================

HERO ANIMATION

==================================================*/

if(document.querySelector(".team-hero")){

    const tl = gsap.timeline({
        delay:.3
    });

    tl.from(".team-hero__eyebrow",{

        y:40,
        opacity:0,
        duration:.8

    })

    .from(".team-hero__title",{

        y:70,
        opacity:0,
        duration:1

    },"-=0.4")

    .from(".team-hero__subtitle",{

        y:70,
        opacity:0,
        duration:1

    },"-=0.6")

    .from(".team-hero p",{

        y:40,
        opacity:0,
        duration:.8

    },"-=0.6")

    .from(".btn",{

        y:30,
        opacity:0,
        duration:.6

    },"-=0.5");

}


/*==================================================

PARALLAX

==================================================*/

const hero = document.querySelector(".team-hero");

if(hero){

    hero.addEventListener("mousemove",(e)=>{

        const x = (e.clientX / window.innerWidth - .5) * 20;

        const y = (e.clientY / window.innerHeight - .5) * 20;

        gsap.to(".team-hero__gradient",{

            x,

            y,

            duration:1

        });

    });

}


/*==================================================

SCROLL PROGRESS

==================================================*/

const progress = document.createElement("div");

progress.className = "scroll-progress";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

    const total =
        document.documentElement.scrollHeight
        - window.innerHeight;

    const percent =
        (window.scrollY / total) * 100;

    progress.style.width =
        percent + "%";

});


/*==================================================

REFRESH

==================================================*/

window.addEventListener("resize",()=>{

    ScrollTrigger.refresh();

});

console.log("TEAM PAGE READY");

/* PLAYER FILTER is handled with delegated events in players-firebase.js
   so it continues working after Firestore replaces the player cards. */


window.addEventListener("load",()=>{

    ScrollTrigger.refresh();

});

console.log("%cTEAM PAGE READY",
"color:#2962FF;font-size:18px;font-weight:bold;");


/*==================================================
PLAYER CARD SCROLL REVEAL
==================================================*/
document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".player-card"));
  if (!cards.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cards.forEach(card => card.classList.add("is-visible"));
    return;
  }
  if (!("IntersectionObserver" in window)) {
    cards.forEach(card => card.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const index = cards.indexOf(entry.target);
      entry.target.style.transitionDelay = `${(index % 3) * 90}ms`;
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  cards.forEach(card => observer.observe(card));
});
