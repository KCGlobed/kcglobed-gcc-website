<template>
  <!-- Renders nothing itself: the theme script adds its snow, tree, sleigh and logo layers to <body>. -->
  <span v-if="false" />
</template>

<script setup lang="ts">
// Christmas theme for the home page hero. Runs only between christmasThemeStart and
// christmasThemeEnd (utils/constants.ts), or when the page is opened with ?christmas=preview
// (except on gccschool.com).
// The theme files live in public/christmas/ and are downloaded only while the theme is on.
import { christmasThemeStart, christmasThemeEnd } from "~/utils/constants";

const CSS_ID = "xmas-theme-css";
const SCRIPT_ID = "xmas-theme-js";
const LAYER_IDS = ["xmas-snow", "xmas-tree", "xmas-sleigh", "xmas-logo"];

function todayInIndia() {
  // en-CA formats dates as YYYY-MM-DD, the same format as the constants
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

// ?christmas=preview is for checking the theme before its dates. It is ignored on the live site.
const PRODUCTION_HOSTS = ["gccschool.com", "www.gccschool.com"];

function isThemeOn() {
  const previewAllowed = !PRODUCTION_HOSTS.includes(window.location.hostname);
  if (previewAllowed && new URLSearchParams(window.location.search).get("christmas") === "preview") return true;
  const today = todayInIndia();
  return today >= christmasThemeStart && today <= christmasThemeEnd;
}

// The theme puts the tree at a fixed spot (left: 39.7%), which lands on the hero's stats cards.
// Instead it stands at the right edge of the "120 Seats Only" card (the last stats card), its left
// half over the card, with its base TREE_BASE_BELOW_CARD px below the card (near the top of the
// next section). (The theme's CSS hides the tree below 768px wide.)
// The tree's width follows the card's (170px on a 229px desktop card) and it is centred on the
// card's right edge. Its snow base rests on the top edge of the purple "Customized for GCCs"
// card below the hero (.company-card, HomeOne/CompanyBar.vue).
const TREE_WIDTH_MAX = 170; // px; the tree artwork is 200 x 420
const TREE_BASE_BELOW_CARD = 70; // px; used only if .company-card is not on the page
// In the artwork the snow base is an ellipse centred at y 404 (bottom at 417) of 420.
// Putting y 410 on the edge lets the snow overlap the edge a little, so no gap shows.
const TREE_GROUND_Y = 410 / 420;
let statsObserver: ResizeObserver | null = null;

function placeTree() {
  const tree = document.getElementById("xmas-tree");
  const cards = document.querySelectorAll<HTMLElement>(".stats-row .stat-box");
  const seatsCard = cards[cards.length - 1]?.getBoundingClientRect();
  if (!tree || !seatsCard) return;
  const width = Math.min(TREE_WIDTH_MAX, seatsCard.width * 0.74);
  const height = (width * 420) / 200;
  tree.style.width = `${width}px`;
  tree.style.left = `${seatsCard.right + window.scrollX - width / 2}px`;
  const ground = document.querySelector(".company-card")?.getBoundingClientRect();
  const groundY = ground ? ground.top : seatsCard.bottom + TREE_BASE_BELOW_CARD;
  tree.style.top = `${groundY + window.scrollY - height * TREE_GROUND_Y}px`;
}

onMounted(() => {
  if (!isThemeOn()) return;

  if (!document.getElementById(CSS_ID)) {
    const link = document.createElement("link");
    link.id = CSS_ID;
    link.rel = "stylesheet";
    link.href = "/christmas/christmas-theme.css";
    document.head.appendChild(link);
  }

  // A fresh <script> runs the theme again each time the visitor comes back to the home page.
  document.getElementById(SCRIPT_ID)?.remove();
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = "/christmas/christmas-theme.js";
  script.onload = () => {
    placeTree();
    window.addEventListener("resize", placeTree);
    const statsRow = document.querySelector(".stats-row");
    if (statsRow && "ResizeObserver" in window) {
      statsObserver = new ResizeObserver(placeTree);
      statsObserver.observe(statsRow);
    }
  };
  document.body.appendChild(script);
});

// The layers sit on <body>, outside this page, so take them away when leaving the home page.
onBeforeUnmount(() => {
  window.removeEventListener("resize", placeTree);
  statsObserver?.disconnect();
  statsObserver = null;

  const w = window as Window & { __xmasSnow?: (on: boolean) => void };
  w.__xmasSnow?.(false); // stop the snow animation loop
  w.__xmasSnow = undefined;

  const logo = document.getElementById("xmas-logo");
  const realLogo = logo?.previousElementSibling as HTMLElement | null;
  if (realLogo) realLogo.style.visibility = "";

  LAYER_IDS.forEach((id) => document.getElementById(id)?.remove());
  document.getElementById(SCRIPT_ID)?.remove();
  document.getElementById(CSS_ID)?.remove();
});
</script>
