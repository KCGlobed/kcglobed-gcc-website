<template>
    <div>
        <LayoutTopHeader />
        <LayoutMainNavbar />
        <!-- <CommonInnerPageBanner pageTitle="Campus CEO" mainTitle="FACULTY" /> -->
        <FormsCareerForm />
        <!-- <CommonCommingSoon /> -->

        <LayoutMainFooter />
        <LayoutCopyRight />
    </div>
</template>

<script setup lang="ts">
// import { defineComponent } from "vue";

// export default defineComponent({});
const { $asset } = useNuxtApp()

useHead({
    title: "Careers at GCC School | Join Our Team",
    meta: [
        { name: "description", content: "Build your career with GCC School in Gurugram. Apply for roles in academics, sales and marketing, operations, technology, and content and design." },
          // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "Careers at GCC School | Join Our Team",
    },
    {
      property: "og:description",
      content:
        "Build your career with GCC School in Gurugram. Apply for roles in academics, sales and marketing, operations, technology, and content and design.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/career",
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
      content: "Careers at GCC School | Join Our Team",
    },
    {
      name: "twitter:description",
      content:
        "Build your career with GCC School in Gurugram. Apply for roles in academics, sales and marketing, operations, technology, and content and design.",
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
      href: "https://gccschool.com/career",
    },
    ]
})

</script>