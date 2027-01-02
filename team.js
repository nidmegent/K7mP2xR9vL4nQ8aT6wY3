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

/*==================================================

PLAYER FILTER

==================================================*/

// Robust delegated player filter (static + Firestore-rendered roster).
document.addEventListener("DOMContentLoaded", () => {
    const filterRoot = document.querySelector(".player-filter");
    const grid = document.querySelector(".player-grid");
    if (!filterRoot || !grid) return;

    const normalize = value => String(value || "").trim().toLowerCase();
    const applyPlayerFilter = (button) => {
        const selected = normalize(button.dataset.filter || "all");
        filterRoot.querySelectorAll(".filter-btn").forEach(item => {
            const active = item === button;
            item.classList.toggle("active", active);
            item.setAttribute("aria-pressed", String(active));
        });
        grid.querySelectorAll(".player-card").forEach((card, index) => {
            const category = normalize(card.dataset.category);
            const visible = selected === "all" || category === selected;
            card.hidden = !visible;
            card.classList.remove("is-visible");
            if (visible) {
                card.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
                requestAnimationFrame(() => card.classList.add("is-visible"));
            }
        });
    };

    filterRoot.addEventListener("click", event => {
        const button = event.target instanceof Element ? event.target.closest(".filter-btn") : null;
        if (!button || !filterRoot.contains(button)) return;
        event.preventDefault();
        applyPlayerFilter(button);
    });

    const initial = filterRoot.querySelector(".filter-btn.active") || filterRoot.querySelector(".filter-btn");
    if (initial) {
        initial.setAttribute("aria-pressed", "true");
        // Expose the function for Firestore refreshes without rebinding listeners.
        window.applyPlayerFilter = applyPlayerFilter;
    }
});

/*==================================================

TEAM STATS

==================================================*/

document.querySelectorAll(".stat-box h2").forEach(counter => {

    const target = Number(counter.dataset.target);

    if (!target) return;

    ScrollTrigger.create({

        trigger: counter,

        start: "top 85%",

        once: true,

        onEnter: () => {

            gsap.fromTo(counter,

                {
                    innerText: 0
                },

                {

                    innerText: target,

                    duration: 2,

                    snap: {
                        innerText: 1
                    },

                    ease: "power2.out",

                    onUpdate() {

                        counter.innerText =
                            Math.floor(counter.innerText);

                    }

                }

            );

        }

    });

});

/*==================================================

SECTION TITLE

==================================================*/

gsap.utils.toArray(".section-title").forEach(title=>{

    gsap.from(title,{

        y:80,

        opacity:0,

        duration:1,

        ease:"power4.out",

        scrollTrigger:{

            trigger:title,

            start:"top 90%"

        }

    });

});

/*==================================================

MAGNET BUTTON

==================================================*/

document.querySelectorAll(".btn").forEach(button=>{

    button.addEventListener("mousemove",e=>{

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width/2;

        const y = e.clientY - rect.top - rect.height/2;

        gsap.to(button,{

            x:x*0.18,

            y:y*0.18,

            duration:.35

        });

    });

    button.addEventListener("mouseleave",()=>{

        gsap.to(button,{

            x:0,

            y:0,

            duration:.35

        });

    });

});

/*==================================================

MOUSE LIGHT

==================================================*/

const light = document.createElement("div");

light.className = "mouse-light";

document.body.appendChild(light);

document.addEventListener("mousemove",e=>{

    gsap.to(light,{

        x:e.clientX,

        y:e.clientY,

        duration:.3,

        ease:"power2.out"

    });

});

/*==================================================

REVEAL

==================================================*/

gsap.utils.toArray(".fade-up").forEach(el=>{

    gsap.from(el,{

        y:70,

        opacity:0,

        duration:1,

        ease:"power3.out",

        scrollTrigger:{

            trigger:el,

            start:"top 85%"

        }

    });

});

/*==================================================

READY

==================================================*/

window.addEventListener("load",()=>{

    ScrollTrigger.refresh();

});

console.log("%cTEAM PAGE READY",
"color:#2962FF;font-size:18px;font-weight:bold;");


/*==================================================
PLAYER CARD SCROLL REVEAL
==================================================*/
const observePlayerCards = () => {
  const cards = document.querySelectorAll(".player-grid .player-card:not([data-reveal-ready])");
  if (!cards.length) return;
  cards.forEach(card => {
    card.dataset.revealReady = "true";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      card.classList.add("is-visible");
      return;
    }
    playerCardObserver.observe(card);
  });
};
const playerCardObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    obs.unobserve(entry.target);
  });
}, { threshold: 0.08, rootMargin: "0px 0px -25px 0px" }) : null;
document.addEventListener("DOMContentLoaded", observePlayerCards);
window.observePlayerCards = observePlayerCards;
