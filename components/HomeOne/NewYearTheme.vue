<template>
  <!-- Renders nothing itself: the theme script adds its fireworks, balloons, plane and logo layers to <body>. -->
  <span v-if="false" />
</template>

<script setup lang="ts">
// New Year 2027 theme for the home page hero. Runs only between newYearThemeStart and
// newYearThemeEnd (utils/constants.ts), both days included, by India time.
// The theme files live in public/newyear/ and are downloaded only while the theme is on.
import { newYearThemeStart, newYearThemeEnd } from "~/utils/constants";

const CSS_ID = "ny-theme-css";
const SCRIPT_ID = "ny-theme-js";
const LAYER_IDS = ["ny-sky", "ny-balloons", "ny-plane", "ny-logo"];

function todayInIndia() {
  // en-CA formats dates as YYYY-MM-DD, the same format as the constants
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function isThemeOn() {
  const today = todayInIndia();
  return today >= newYearThemeStart && today <= newYearThemeEnd;
}

// The theme puts the "2027" balloons at a fixed spot (left: 40.4%), which lands on the hero's
// stats cards. Desktop and tablet: they float just above the stats row, centred on the gap
// between the 3rd and 4th card, to the right of the hero text.
// Phones: no balloons (hidden in public/newyear/newyear-theme.css).
const BALLOONS_WIDTH_MAX = 180; // px, the theme's own size
const BALLOONS_GAP_ABOVE_CARDS = 8; // px between the balloon strings and the top of the cards
let statsObserver: ResizeObserver | null = null;

function placeBalloons() {
  const balloons = document.getElementById("ny-balloons");
  if (!balloons || window.innerWidth < 768) return;

  const cards = document.querySelectorAll<HTMLElement>(".stats-row .stat-box");
  if (cards.length < 4) return;
  const left = cards[2].getBoundingClientRect();
  const right = cards[3].getBoundingClientRect();
  if (Math.abs(left.top - right.top) > 2) return; // cards wrapped onto two lines: keep the default spot

  const width = Math.min(BALLOONS_WIDTH_MAX, right.width * 0.8);
  balloons.style.width = `${width}px`;
  const height = balloons.offsetHeight;
  const centerX = (left.right + right.left) / 2;
  balloons.style.left = `${centerX + window.scrollX - width / 2}px`;
  balloons.style.top = `${left.top + window.scrollY - height - BALLOONS_GAP_ABOVE_CARDS}px`;
}

onMounted(() => {
  if (!isThemeOn()) return;

  if (!document.getElementById(CSS_ID)) {
    const link = document.createElement("link");
    link.id = CSS_ID;
    link.rel = "stylesheet";
    link.href = "/newyear/newyear-theme.css";
    document.head.appendChild(link);
  }

  // A fresh <script> runs the theme again each time the visitor comes back to the home page.
  document.getElementById(SCRIPT_ID)?.remove();
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = "/newyear/newyear-theme.js";
  script.onload = () => {
    placeBalloons();
    window.addEventListener("resize", placeBalloons);
    const statsRow = document.querySelector(".stats-row");
    if (statsRow && "ResizeObserver" in window) {
      statsObserver = new ResizeObserver(placeBalloons);
      statsObserver.observe(statsRow);
    }
  };
  document.body.appendChild(script);
});

// The layers sit on <body>, outside this page, so take them away when leaving the home page.
onBeforeUnmount(() => {
  window.removeEventListener("resize", placeBalloons);
  statsObserver?.disconnect();
  statsObserver = null;

  const w = window as Window & { __nySky?: (on: boolean) => void; __nyBurst?: unknown };
  w.__nySky?.(false); // stop the fireworks and confetti loop
  w.__nySky = undefined;
  w.__nyBurst = undefined;

  // The New Year logo sits right after the real logo, which the script hid.
  const logo = document.getElementById("ny-logo");
  const realLogo = logo?.previousElementSibling as HTMLElement | null;
  if (realLogo) realLogo.style.visibility = "";

  LAYER_IDS.forEach((id) => document.getElementById(id)?.remove());
  document.getElementById(SCRIPT_ID)?.remove();
  document.getElementById(CSS_ID)?.remove();
});
</script>
