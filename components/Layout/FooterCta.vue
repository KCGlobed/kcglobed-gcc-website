<template>
  <!-- Lead CTA banner shown at the top of the footer ("Your next chapter starts here") -->
  <div class="footer-cta-banner ptb-80 text-center">
    <div class="container">
      <span class="eyebrow gold-text">{{ ctaEyebrow || '60 SEATS · ONE EXAM · SEP 2026' }}</span>
      <h2 class="cta-heading text-white mt-2 mb-3">
        <template v-if="ctaTitle">{{ ctaTitle }}</template>
        <template v-else>Your US Taxation Career<br class="d-none d-md-block" /> Starts With One Step.</template>
      </h2>
      <p class="cta-subtitle mb-4">{{ ctaSubtitle || 'Whether you are ready to apply or still weighing your options, the next move is simple.' }}</p>

      <div class="d-flex justify-content-center align-items-center gap-3 flex-wrap">
        <NuxtLink to="/nfet-exam" class="btn btn-nfet-apply">
          Apply For NFET <i class="ti ti-arrow-right ms-1"></i>
        </NuxtLink>
        <!-- <button class="btn btn-parent-consult">
          Talk To A Counsellor
        </button> -->
      </div>

      <div class="mt-4">
        <a href="#" class="prospectus-link">Download the Prospectus</a>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  ctaEyebrow: { type: String, default: '' },
  ctaTitle: { type: String, default: '' },
  ctaSubtitle: { type: String, default: '' },
})
</script>

<style scoped>
/* Same background and text colour as the footer it sits in */
.footer-cta-banner {
  background-color: #2A133F;
  color: rgba(255, 255, 255, 0.65);
  padding: 80px 0 60px 0;
}

.eyebrow {
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  display: block;
}

.gold-text {
  color: #FFAF3D;
  font-size: 20px; /* Gold Yellow accent */
}

.cta-heading {
  font-size: 44px;
  font-weight: 800;
  line-height: 1.2;
}

.cta-subtitle {
  color: rgba(255, 255, 255, 0.65);
  font-size: 15px;
  max-width: 600px;
  font-weight: 400;
  margin: 0 auto;
}

/* CTA Buttons */
.btn-nfet-apply {
  background-color: #FFAF3D !important;
  color: #000000 !important;
  font-weight: 700;
  font-size: 14px;
  border-radius: 6px;
  padding: 10px 24px;
  border: none;
  transition: all 0.3s ease;
}

.btn-nfet-apply:hover {
  background-color: #E5A93C !important;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(254, 175, 61, 0.3);
}

.btn-parent-consult {
  background-color: transparent !important;
  color: #ffffff !important;
  border: 1.5px solid rgba(255, 255, 255, 0.2) !important;
  font-weight: 700;
  font-size: 14px;
  border-radius: 6px;
  padding: 10px 24px;
  transition: all 0.3s ease;
}

.btn-parent-consult:hover {
  background-color: rgba(255, 255, 255, 0.05) !important;
  transform: translateY(-2px);
}

.prospectus-link {
  color: rgba(255, 255, 255, 0.75);
  font-size: 13px;
  text-decoration: underline;
  transition: color 0.3s ease;
}

.prospectus-link:hover {
  color: #ffffff;
}

/* Responsive adjustments */
@media (max-width: 991px) {
  .cta-heading {
    font-size: 32px;
  }
}

@media (max-width: 575px) {
  .cta-heading {
    font-size: 26px;
  }
}
</style>
