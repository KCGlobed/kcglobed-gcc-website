<template>
  <div>
    <!-- <Preloader v-if="isLoading" /> -->
    <MobileDeviceNavbar />
    <NuxtPage />
    <SearchPopup />
    <!-- MainSidebar is not rendered: it is an unused leftover from the site template
         ("Join Tuva", lorem ipsum, links to /blog and /blog-details, which do not
         exist). Nothing can open it (its menu button is commented out in
         MainNavbar), but its text and broken links were in the HTML of every page. -->
    <!-- <MainSidebar /> -->
    <GoTop />
    <HelpSupportModal v-model="showHelpModal" />



    <!-- feedback button & popup (only on myaccount) -->
    <button v-if="isMyAccount" class="feedback-btn" @click="showFeedback = true"><i class="ti ti-message"></i></button>
    <FeedbackPopup v-if="isMyAccount" v-model="showFeedback" />

    <!-- only show on non‑profile routes -->
    <ContactSlide v-if="showContactSlide" />
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, provide } from "vue";
import { useRoute } from "vue-router";         // Nuxt3: from '#app'
import Preloader from "./Preloader.vue";
import MobileDeviceNavbar from "./MobileDeviceNavbar.vue";
import SearchPopup from "./SearchPopup.vue";
import MainSidebar from "./MainSidebar.vue";
import ContactSlide from "../components/ContactSlide/ContactSlide.vue";
import GoTop from "./GoTop.vue";
import FeedbackPopup from "../components/FeedbackPopup.vue";
import HelpSupportModal from "../components/HelpSupportModal.vue";

export default defineComponent({
  components: {
    // Preloader,
    MobileDeviceNavbar,
    SearchPopup,
    MainSidebar,
    GoTop,
    ContactSlide,               // register it
    FeedbackPopup,
    HelpSupportModal
  },
  setup() {
    const route = useRoute();

    const isMyAccount = computed(() => {
      return route.name === "myaccount" || route.path === "/myaccount";
    });

    const showContactSlide = computed(() => {
      // adjust the check to match your profile route name/path
      return !isMyAccount.value && route.path !== "/consultant/profile";
    });

    const showFeedback = ref(false);
    const showHelpModal = ref(false);

    const toggleFeedbackModal = () => {
      showFeedback.value = !showFeedback.value;
    };

    const toggleHelpModal = () => {
      showHelpModal.value = !showHelpModal.value;
    };

    provide("toggleFeedbackModal", toggleFeedbackModal);
    provide("toggleHelpModal", toggleHelpModal);

    return { showContactSlide, showFeedback, showHelpModal, isMyAccount, toggleFeedbackModal, toggleHelpModal };
  },
  // data() {
  //   return {
  //     isLoading: true,
  //   };
  // },
  // mounted() {
  //   setTimeout(() => {
  //     this.isLoading = false;
  //   }, 60);
  // },
});
</script>

<style>
.feedback-btn {
  position: fixed;
  right: 5px;
  bottom: 6rem;
  background: #A13E99;
  color: #fff;
  border: none;
  padding: .75rem 1rem;
  border-radius: 50px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, .3);
  cursor: pointer;
  z-index: 999;
  font-weight: 500;
  transition: background 0.3s ease;
}

.feedback-btn i {
  font-size: 24px;
}

.feedback-btn:hover {
  background: #74326e;
}
</style>
