<template>
  <div style="display: flex; flex-direction: column; min-height: 100vh;">
    <LayoutTopHeader />
    <LayoutMainNavbar />
    <div style="flex: 1; display: flex; align-items: center; justify-content: center; background: #f3f4f8;">
      <FormsLoginForm />
    </div>
    <LayoutMainFooter />
  </div>
</template>

<script setup lang="ts">
const { $asset } = useNuxtApp()

useHead({
  title: "Student Login | Access Your GCC School Account",

  meta: [
    {
      name: "description",
      content:
        "Access your GCC School student portal, learning dashboard and academic resources securely.",
    },

    // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "Student Login | Access Your GCC School Account",
    },
    {
      property: "og:description",
      content:
        "Access your GCC School student portal, learning dashboard and academic resources securely.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/login",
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
      content: "Student Login | Access Your GCC School Account",
    },
    {
      name: "twitter:description",
      content:
        "Access your GCC School student portal, learning dashboard and academic resources securely.",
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
      href: "https://gccschool.com/login",
    },
  ],
});

onMounted(() => {
  const token = localStorage.getItem('gcc_access_token')
  if (token) {
    window.location.href = '/myaccount'
  }
})
</script>