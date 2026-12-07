<template>
  <button
    type="button"
    id="backtotop"
    :class="['position-fixed text-center border-0 p-0', { active: isTop }]"
    aria-label="Back to top"
    @click="scrollToTop()"
  >
    <!-- Inline SVG (same arrow as the Tabler "arrow-move-up" icon). The old icon
         element also contained the word "north", which printed as page text. -->
    <i aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        style="vertical-align: middle;">
        <path d="M12 13v-10" />
        <path d="M9 6l3 -3l3 3" />
        <path d="M12 17a2 2 0 1 1 0 4a2 2 0 0 1 0 -4z" />
      </svg>
    </i>
  </button>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "GoTop",
  data() {
    return {
      isTop: false,
    };
  },
  methods: {
    scrollToTop() {
      window.scrollTo(0, 0);
    },
  },
  mounted() {
    window.addEventListener("scroll", () => {
      let scrollPos = window.scrollY;
      if (scrollPos >= 100) {
        this.isTop = true;
      } else {
        this.isTop = false;
      }
    });
  },
});
</script>
