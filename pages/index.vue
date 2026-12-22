<template>
  <div>
    <LayoutTopHeader />
    <LayoutMainNavbar />
    <HomeOneMainBanner />
    <!-- Christmas theme on the hero, 10-25 Dec (dates in utils/constants.ts) -->
    <HomeOneChristmasTheme />
    <!-- New Year theme on the hero, 26 Dec - 3 Jan (dates in utils/constants.ts) -->
    <HomeOneNewYearTheme />
    <HomeOneCompanyBar />
    <HomeOneInformationForInternationalStudents />
    <HomeGovtProgram />
    <CommonGrowthTrend />
    <CommonPathwayYourSuccess />
    <CommonEligibilityCriteria />
    <HomeOneProgramsAndOutcomes />
    <!-- <HomeOneFutureStudents /> -->
    <LazyCommonGccSchool hydrate-on-visible />
    <!-- <CommonDirectorSpeach /> -->
    <LazyCommonGccCommerse hydrate-on-visible />
    
    
    <LazyCommonPathway hydrate-on-visible />
    <!-- Faculty & Mentors: Think Tank, Subject Matter Experts and Industry Mentors are tabs inside this section -->
    <LazyHomeOneCurrentAcademicStudents hydrate-on-visible />
    <!-- <CommonThinkTank /> -->
    <CommonIndustryMentor :show-mentors="false" />
    <!-- <HomeOneNfetAndParents /> -->
    <LazyCommonFunFact hydrate-on-visible />
    <!-- <CommonNewsCard /> -->
    <LazyHomeOneSpotlightSection hydrate-on-visible />
    <LazyHomeOneStudentParentVideoSection hydrate-on-visible />
    <LazyHomeOneInstagramReelsSection hydrate-on-visible />
    <LazyCommonPowerHouse hydrate-on-visible />
    <LazyCommonTrustecoSystem hydrate-on-visible />
    <!-- <HomeOneResourcesAndNews /> -->
    <LazyCommonFaqSection hydrate-on-visible />
    <!-- <CommonCampus /> -->
    <LayoutMainFooter
      cta-eyebrow="Your Next Chapter Starts Here"
      cta-title="The Next Chapter of Your Professional Journey Starts Here."
      cta-subtitle="Take the next step towards a career shaped by industry expectations, professional expertise and opportunities in the evolving world of global finance." />
    <LayoutCopyRight />

    <!-- Event Popup -->
    <!-- <CommonEventPopup /> -->
  </div>
</template>

<script setup lang="ts">
import HomeGovtProgram from '~/components/HomeOne/HomeGovtProgram.vue';
import HomeOneProgramsAndOutcomes from '~/components/HomeOne/ProgramsAndOutcomes.vue';
import HomeOneNfetAndParents from '~/components/HomeOne/NfetAndParents.vue';
import HomeOneSpotlightSection from '~/components/HomeOne/SpotlightSection.vue';
import HomeOneStudentParentVideoSection from '~/components/HomeOne/StudentParentVideoSection.vue';
import HomeOneResourcesAndNews from '~/components/HomeOne/ResourcesAndNews.vue';
import EligibilityCriteria from '~/components/Common/EligibilityCriteria.vue';
import FloorMap from '~/components/Common/FloorMap.vue';

const { $asset } = useNuxtApp()

useHead({
  title: "GCC School | Accounting & Finance Careers for Graduates",
  meta: [
    { name: 'description', content: "GCC School prepares commerce graduates for global accounting and finance careers through AI-enabled programs in International Accounting, US Accounting and US Taxation." },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "GCC School | Accounting & Finance Careers for Graduates",
    },
    {
      property: "og:description",
      content:
        "GCC School prepares commerce graduates for global accounting and finance careers through AI-enabled programs in International Accounting, US Accounting and US Taxation.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/",
    },
    {
      property: "og:site_name",
      content: "GCC School",
    },
    {
      property: "og:image",
      content: $asset('static/images/GCC_OG_IMAGE.png'),
    },
    {
      property: "og:image:width",
      content: "1200",
    },
    {
      property: "og:image:height",
      content: "630",
    },
    {
      property: "og:locale",
      content: "en_IN",
    },

    // Twitter
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "GCC School | Accounting & Finance Careers for Graduates",
    },
    {
      name: "twitter:description",
      content:
        "GCC School prepares commerce graduates for global accounting and finance careers through AI-enabled programs in International Accounting, US Accounting and US Taxation.",
    },
    {
      name: "twitter:image",
      content: $asset('static/images/GCC_OG_IMAGE.png'),
    },
  ],
  link: [
    {
      rel: "canonical",
      href: "https://gccschool.com/",
    },
  ],
  
})
</script>
