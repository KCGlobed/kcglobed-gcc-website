<template>
    <div>
        <LayoutTopHeader />
        <LayoutMainNavbar />
        <CampusLifeCampusBanner />
        <CampusTour />
        <CommonFloorMap />
        <CampusLifeCampusOutcome />
        <CampusLifeCampusGoal />
        <LayoutMainFooter />
        <LayoutCopyRight />
    </div>
</template>

<script setup lang="ts">
import CampusTour from '~/components/Common/CampusTour.vue';

// import { defineComponent } from "vue";

// export default defineComponent({});
const { $asset } = useNuxtApp()

useHead({
    title: "Campus Life at GCC School | DLF Cyber City, Gurugram",
    meta: [
        { name: "description", content: "See life at GCC School's DLF Cyber City campus in Gurugram: student clubs, sessions with industry leaders and facilities. Book a campus tour." },
        // Open Graph
        {
            property: "og:type",
            content: "website",
        },
        {
            property: "og:title",
            content:
                "Campus Life at GCC School | DLF Cyber City, Gurugram",
        },
        {
            property: "og:description",
            content:
                "See life at GCC School's DLF Cyber City campus in Gurugram: student clubs, sessions with industry leaders and facilities. Book a campus tour.",
        },
        {
            property: "og:url",
            content: "https://gccschool.com/campus-life",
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
                "Campus Life at GCC School | DLF Cyber City, Gurugram",
        },
        {
            name: "twitter:description",
            content:
                "See life at GCC School's DLF Cyber City campus in Gurugram: student clubs, sessions with industry leaders and facilities. Book a campus tour.",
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
            href: "https://gccschool.com/campus-life",
        },

    ]
})
</script>