<template>
  <div>
    <LayoutTopHeader />
    <LayoutMainNavbar />
    <!-- <CommonCommingSoon /> -->
    <NfetBanner />
    <NfetWhoCanApply />
    <NfetForGraduate />
    <NfetSyllbus />
    <NfetExamStructure />
    <NfetAfterClearing />
    <NfetTestingWindow />
    <!-- <NfetDiagonstic /> -->

    <NfetGuidline />
    <NfetPartner />
    <NfetFinanceCareer />
    <NfetFaq />

    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>

<script setup lang="ts">
import NfetBanner from '~/components/nfet/NfetBanner.vue';

const { $asset } = useNuxtApp()

useHead({
  title: "NFET Exam: Eligibility, Syllabus & Dates | GCC School",
  meta: [
    {
      name: "description",
      content:
        "NFET is GCC School's National Finance Entrance Test for commerce graduates. See eligibility, syllabus, exam pattern, test dates and how to register."
    },
    // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content:
        "NFET Exam: Eligibility, Syllabus & Dates | GCC School",
    },
    {
      property: "og:description",
      content:
        "NFET is GCC School's National Finance Entrance Test for commerce graduates. See eligibility, syllabus, exam pattern, test dates and how to register.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/nfet-exam",
    },
    {
      property: "og:site_name",
      content: "GCC School",
    },
    {
      property: "og:image",
      content:
        $asset('static/images/GCC_OG_IMAGE.png'),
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
      content:
        "NFET Exam: Eligibility, Syllabus & Dates | GCC School",
    },
    {
      name: "twitter:description",
      content:
        "NFET is GCC School's National Finance Entrance Test for commerce graduates. See eligibility, syllabus, exam pattern, test dates and how to register.",
    },
    {
      name: "twitter:image",
      content:
        $asset('static/images/GCC_OG_IMAGE.png'),
    },
  ],

  link: [
    {
      rel: "canonical",
      href: "https://gccschool.com/nfet-exam",
    },
  ]
})
</script>