<template>
    <div>
        <LayoutTopHeader />
        <LayoutMainNavbar />
        <FormsPartnerWithUsForm />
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
    title: "Partner With GCC School | Collaboration Opportunities",
    meta: [
        { name: "description", content: "Partner with GCC School to connect education and industry. Explore institutional collaborations, affiliate opportunities and corporate alliances." },
        // Open Graph
        {
            property: "og:type",
            content: "website",
        },
        {
            property: "og:title",
            content:
                "Partner With GCC School | Collaboration Opportunities",
        },
        {
            property: "og:description",
            content:
                "Partner with GCC School to connect education and industry. Explore institutional collaborations, affiliate opportunities and corporate alliances.",
        },
        {
            property: "og:url",
            content: "https://gccschool.com/partner-with-us",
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
                "Partner With GCC School | Collaboration Opportunities",
        },
        {
            name: "twitter:description",
            content:
                "Partner with GCC School to connect education and industry. Explore institutional collaborations, affiliate opportunities and corporate alliances.",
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
            href: "https://gccschool.com/partner-with-us",
        },

    ]
})
</script>
