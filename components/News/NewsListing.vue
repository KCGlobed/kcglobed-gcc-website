<template>
    <div class="news-listing-area ptb-100">
        <div class="container">
            <p class="news-intro text-center">News, media coverage and announcements from GCC School and KC GlobEd.</p>
            <div v-if="pending && newsList.length === 0" class="text-center py-5">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
            <div v-else class="row g-4 justify-content-center">
                <div v-for="news in newsList" :key="news.id" class="col-lg-4 col-md-6" data-aos="fade-up">
                    <CommonNewsItemCard :news="news" />
                </div>
                <div v-if="newsList.length === 0" class="col-12 text-center py-5">
                    <h3>No news found.</h3>
                </div>
            </div>

            <!-- Pagination: real links (/news, /news?page=2 ...) -->
            <nav v-if="totalPages > 1" aria-label="News pages" class="inner-pages-pagination mt-5">
                <ul class="pagination">
                    <li class="page-item" :class="{ disabled: currentPage === 1 }">
                        <a class="page-link" :href="pageHref(Math.max(currentPage - 1, 1))" rel="prev" aria-label="Previous page"
                            @click.prevent="changePage(currentPage - 1)">
                            <i class="ti ti-chevron-left" aria-hidden="true"></i>
                        </a>
                    </li>
                    <li v-for="page in totalPages" :key="page" class="page-item">
                        <a class="page-link" :class="{ active: page === currentPage }" :href="pageHref(page)"
                            :aria-current="page === currentPage ? 'page' : undefined" @click.prevent="changePage(page)">
                            {{ page }}
                        </a>
                    </li>
                    <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                        <a class="page-link" :href="pageHref(Math.min(currentPage + 1, totalPages))" rel="next" aria-label="Next page"
                            @click.prevent="changePage(currentPage + 1)">
                            <i class="ti ti-chevron-right" aria-hidden="true"></i>
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'

const PAGE_SIZE = 6
const config = useRuntimeConfig()
const route = useRoute()
const router = useRouter()

// Page number comes from the address (/news?page=2) so every page is a real link
const currentPage = computed(() => {
    const n = parseInt(String(route.query.page ?? '1'), 10)
    return Number.isFinite(n) && n > 0 ? n : 1
})
const pageHref = (page: number) => (page > 1 ? `/news?page=${page}` : '/news')

// Fetched during server rendering, so the headlines are in the page's HTML
const { data, pending } = useFetch<any>(`${config.public.apiBase}/api/blog/website_seminar_page_list`, {
    key: computed(() => `news-list-${currentPage.value}`),
    query: computed(() => ({ page: currentPage.value, page_size: PAGE_SIZE })),
    transform: (response: any) => ({
        items: response?.success ? (response.data || []) : [],
        totalPages: response?.pagination?.total_pages || 1,
    }),
})

const newsList = computed<any[]>(() => data.value?.items || [])
const totalPages = computed(() => data.value?.totalPages || 1)

const changePage = (page: number) => {
    if (page < 1 || page > totalPages.value || page === currentPage.value) return
    router.push(pageHref(page))
}

// Scroll to top of listing after changing page
watch(currentPage, () => {
    if (import.meta.client) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
})
</script>

<style scoped>
.news-listing-area {
    background: #f8fafc;
}

.news-intro {
    max-width: 720px;
    margin: 0 auto 40px;
}

.ptb-100 {
    padding-top: 100px;
    padding-bottom: 100px;
}

/* ========== Pagination ========== */
.inner-pages-pagination .pagination {
    justify-content: center;
    gap: 10px;
}

.inner-pages-pagination .page-item .page-link {
    width: 45px;
    height: 45px;
    line-height: 45px;
    padding: 0;
    text-align: center;
    border-radius: 50% !important;
    background: #fff;
    border: 1px solid #e2e8f0;
    color: #64748b;
    font-weight: 600;
    transition: all 0.3s ease;
}

.inner-pages-pagination .page-item .page-link:hover,
.inner-pages-pagination .page-item .page-link.active {
    background: linear-gradient(135deg, #A13E99, #F1A63E);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 4px 12px rgba(161, 62, 153, 0.25);
}

@media (max-width: 991px) {
    .ptb-100 {
        padding-top: 80px;
        padding-bottom: 80px;
    }
}

@media (max-width: 767px) {
    .ptb-100 {
        padding-top: 60px;
        padding-bottom: 60px;
    }
}
</style>
