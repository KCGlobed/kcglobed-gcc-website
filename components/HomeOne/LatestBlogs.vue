<template>
    <section v-if="posts.length" class="latest-blogs-section ptb-100">
        <div class="container">
            <div class="section-header text-center mb-50">
                <h2 class="title">Latest from the <span class="highlight">GCC School Blog</span></h2>
            </div>

            <div class="row g-4">
                <div v-for="post in posts" :key="post.id" class="col-lg-4 col-md-6 col-12">
                    <article class="blog-teaser">
                        <h3 class="blog-teaser-title">
                            <NuxtLink :to="`/blogs/${post.slug}`">{{ post.title }}</NuxtLink>
                        </h3>
                        <p v-if="post.summary" class="blog-teaser-summary">{{ post.summary }}</p>
                        <NuxtLink :to="`/blogs/${post.slug}`" class="blog-teaser-link">
                            Read article <i class="ti ti-arrow-narrow-right"></i>
                        </NuxtLink>
                    </article>
                </div>
            </div>

            <div class="text-center mt-5">
                <NuxtLink to="/blogs" class="view-all-link">View all articles</NuxtLink>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
// "Latest from the GCC School Blog": the three most recent blog posts (title,
// one-line summary, 'Read article' link), fetched during SSR so the links are in the HTML.
const config = useRuntimeConfig();
const apiBase = config.public.apiBase || '';

type Teaser = { id: string | number; slug: string; title: string; summary: string; date: string };

const { data } = await useFetch<Teaser[]>(`${apiBase}/api/blog/websiteblogs_list`, {
    key: 'home-latest-blogs',
    query: { ordering: '-createdAt', page: 1, pageSize: 3 },
    transform: (res: any) => {
        const list: any[] = res?.data || (Array.isArray(res) ? res : []);
        return list
            .filter((b) => b?.slug && b?.title)
            .map((b) => ({
                id: b.id,
                slug: b.slug,
                title: b.title,
                summary: (b.excerpt || b.metaDescription || '').trim(),
                date: b.published_at || b.created_at || '',
            }))
            .sort((a, b) => (a.date < b.date ? 1 : -1))
            .slice(0, 3);
    },
});

const posts = computed(() => data.value || []);
</script>

<style scoped>
.latest-blogs-section {
    background: #ffffff;
}

.title {
    font-size: 32px;
    font-weight: 700;
    color: #0d0d25;
    text-transform: uppercase;
    line-height: 1.3;
}

.highlight {
    color: #F1A63E;
}

.blog-teaser {
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 28px;
    border-radius: 16px;
    background: #f8faff;
    border: 1px solid rgba(70, 55, 114, 0.1);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.blog-teaser-title {
    font-size: 20px;
    line-height: 1.4;
    margin-bottom: 12px;
}

.blog-teaser-title a {
    color: #0d0d25;
}

.blog-teaser-title a:hover {
    color: #A13E99;
}

.blog-teaser-summary {
    font-size: 15px;
    color: #555;
    margin-bottom: 20px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.blog-teaser-link {
    margin-top: auto;
    font-weight: 600;
    color: #A13E99;
}

.view-all-link {
    display: inline-block;
    padding: 12px 28px;
    border-radius: 8px;
    background: #A13E99;
    color: #ffffff;
    font-weight: 600;
}

.view-all-link:hover {
    background: #463772;
    color: #ffffff;
}

@media (max-width: 767px) {
    .title {
        font-size: 24px;
    }
}
</style>
