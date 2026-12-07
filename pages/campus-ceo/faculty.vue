<template>
    <div>
        <LayoutTopHeader />
        <LayoutMainNavbar />
        <!-- <CommonInnerPageBanner pageTitle="Campus CEO" mainTitle="FACULTY" /> -->
        <FormsCampusCeoFacultyForm />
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
    title: "Campus CEO Faculty Program | GCC School",
    meta: [
        { name: "description", content: "Empower your students as a GCC School Faculty Campus CEO. Mentor the next generation of professionals and lead corporate engagement initiatives at your college." },
         // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "Campus CEO Faculty Program | GCC School",
    },
    {
      property: "og:description",
      content:
        "Meet the expert faculty members and mentors guiding students toward successful finance careers at GCC School.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/campus-ceo/faculty",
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
      content: "Campus CEO Faculty Program | GCC School",
    },
    {
      name: "twitter:description",
      content:
        "Meet the expert faculty members and mentors guiding students toward successful finance careers at GCC School.",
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
      href: "https://gccschool.com/campus-ceo/faculty",
    },
    ]
})

</script>

<style scoped></style>
