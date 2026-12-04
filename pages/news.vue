 page<template>
  <div>
    <LayoutTopHeader class="style2-top-header" />
    <LayoutMainNavbar />
    <CommonInnerPageBanner pageTitle="News & Updates" mainTitle="NEWS" />
    <NewsListing />
    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "GCC School News, Media Coverage & Updates",
  meta: [
    { name: 'description', content: 'Read the latest GCC School news, media coverage, events and announcements from GCC School and KC GlobEd, including university and industry tie-ups.' }
  ]
})
</script>

<style scoped>
/* Any page-specific styles if needed */
</style>
