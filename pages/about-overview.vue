<template>
  <div>
    <LayoutTopHeader />
    <LayoutMainNavbar />
    <AboutBanner />

    <AboutMeetCreater />

    <AboutThinkTank />
    <AboutCoreValue />
    <AboutIndustryMentor />
    <CommonSubjectMatterExpert />
    <CommonTrustecoSystem />
    <!-- Knowledge / Testing & Technical / Financing Partners: H3s under the 'Trusted Ecosystem' H2 -->
    <AboutTechPartner />






    <CommonSusentiableGoal />
    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>
<script setup lang="ts">

const { $asset } = useNuxtApp()

useHead({
  title: "About GCC School | Get Hired First, Then Trained",
  meta: [
    { name: "description", content: "Learn about GCC School's vision, leadership and its Get Hired First, Then Trained model that links finance education with corporate hiring." },
    // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "About GCC School | Get Hired First, Then Trained",
    },
    {
      property: "og:description",
      content:
        "Learn about GCC School's vision, leadership and its Get Hired First, Then Trained model that links finance education with corporate hiring.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/about-overview",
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
      content: "About GCC School | Get Hired First, Then Trained",
    },
    {
      name: "twitter:description",
      content:
        "Learn about GCC School's vision, leadership and its Get Hired First, Then Trained model that links finance education with corporate hiring.",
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
      href: "https://gccschool.com/about-overview",
    },
  ]
})
</script>
