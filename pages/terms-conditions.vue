<template>
  <div>
    <LayoutTopHeader />
    <LayoutMainNavbar />
    <TermsConditions />
    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>

<script setup lang="ts">
const { $asset } = useNuxtApp()

useHead({
  title: "Terms & Conditions | GCC School Website Use & Services",
  meta: [
    { name: "description", content: "Read the official terms and conditions for using the GCC School website, services, and academic programs. Stay informed about our guidelines and policies." },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "Terms & Conditions | GCC School Website Use & Services",
    },
    {
      property: "og:description",
      content:
        "Read the terms and conditions governing the use of GCC School’s website, programs, admissions and services.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/terms-conditions",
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
      content: "Terms & Conditions | GCC School Website Use & Services",
    },
    {
      name: "twitter:description",
      content:
        "Read the terms and conditions governing the use of GCC School’s website, programs, admissions and services.",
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
      href: "https://gccschool.com/terms-conditions",
    },
  ]
})
</script>
