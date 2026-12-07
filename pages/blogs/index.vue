<template>
  <div class="blogs-page-wrapper bg-light pb-5">
    <LayoutTopHeader />
    <LayoutMainNavbar />

    <!-- Custom Search Banner for Blogs -->
    <BlogSearchBanner 
      v-model="search" 
      :resultsCount="totalResults" 
      @search="handleSearch"
    />

    <!-- Filters Bar -->
    <!-- <div class="container mt-n4 position-relative" style="z-index: 5;">
      <div class="bg-white shadow rounded-4 p-4 filter-container border-0">
        <div class="row g-4 align-items-center">
          <div class="col-lg-3 col-md-6">
            <div class="filter-item">
              <span class="filter-label text-uppercase fw-bold text-muted mb-2 d-block">
                <i class="ti ti-calendar-event me-1"></i> Date Range
              </span>
              <div class="input-group input-group-sm date-group">
                <input v-model="startDate" type="date" class="form-control border-end-0" placeholder="From" />
                <span class="input-group-text bg-white text-muted px-1">to</span>
                <input v-model="endDate" type="date" class="form-control border-start-0" placeholder="To" />
              </div>
            </div>
          </div>
          <div class="col-lg-3 col-md-6">
            <div class="filter-item">
              <span class="filter-label text-uppercase fw-bold text-muted mb-2 d-block">
                <i class="ti ti-sort-descending me-1"></i> Sort By
              </span>
              <select v-model="ordering" class="form-select form-select-sm premium-select">
                <option value="-createdAt">Newest First</option>
                <option value="createdAt">Oldest First</option>
                <option value="title">Title (A-Z)</option>
                <option value="-title">Title (Z-A)</option>
              </select>
            </div>
          </div>
          <div class="col-lg-4 col-md-8">
            <div class="d-flex flex-wrap gap-2 pt-4">
              <span v-if="startDate || endDate" class="badge rounded-pill bg-light text-dark border fw-medium px-3 py-2 fs-8">
                Date Filter Active
                <i class="ti ti-x ms-1 cursor-pointer" @click="startDate = ''; endDate = ''"></i>
              </span>
            </div>
          </div>
          <div class="col-lg-2 col-md-4 text-end">
            <button class="btn btn-link text-decoration-none text-muted fs-7 fw-bold reset-btn p-0" @click="clearFilters">
              <i class="ti ti-rotate-clockwise fs-5"></i> RESET FILTERS
            </button>
          </div>
        </div>
      </div>
    </div> -->

    <!-- Blogs Grid -->
    <div class="container pt-4 pb-5">
      <!-- Error State -->
      <div v-if="error" class="alert alert-danger" role="alert">
        <div class="d-flex align-items-center">
          <i class="ti ti-alert-triangle fs-3 me-3"></i>
          <div>
            <h4 class="alert-heading mb-1">Connection Error</h4>
            <p class="mb-0">Unable to reach the blog service. Please check your connection.</p>
          </div>
        </div>
        <hr>
        <button class="btn btn-sm btn-outline-danger" @click="refresh">Retry Connection</button>
      </div>

      <!-- Blogs Content: rendered on the server; each card is a real link to its post -->
      <div id="blogs-grid" class="row g-4 pt-3">
        <div class="col-lg-4 col-md-6 col-12" v-for="blog in blogsList" :key="blog.id" data-aos="fade-up">
          <BlogCard :blog="blog" />
        </div>
      </div>

      <!-- Loading State (client-side page/search changes only) -->
      <div v-if="pending && blogsList.length === 0" class="row g-4 pt-4">
        <div v-for="i in 3" :key="'skel-'+i" class="col-lg-4 col-md-6 col-12">
          <div class="skeleton-card">
            <div class="skeleton-image"></div>
            <div class="skeleton-content pt-3">
              <div class="skeleton-title mb-3"></div>
              <div class="skeleton-meta"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- No Blogs Found -->
      <div v-if="!pending && !error && blogsList.length === 0" class="text-center py-5">
        <div class="mb-3">
          <i class="ti ti-search-off display-1 text-muted opacity-25"></i>
        </div>
        <h4 class="text-muted">No blogs found matching your criteria.</h4>
        <button class="btn btn-link text-decoration-none" @click="clearFilters">Clear all filters</button>
      </div>

      <!-- Pagination: real links (/blogs, /blogs?page=2 ...) so search engines can reach every post -->
      <nav v-if="totalPages > 1" aria-label="Blog pages" class="blog-pagination mt-5">
        <ul class="pagination justify-content-center flex-wrap gap-2 mb-0">
          <li class="page-item" :class="{ disabled: currentPage <= 1 }">
            <a v-if="currentPage > 1" :href="pageHref(currentPage - 1)" class="page-link" rel="prev" @click.prevent="goToPage(currentPage - 1)">Previous</a>
            <span v-else class="page-link">Previous</span>
          </li>
          <li v-for="n in totalPages" :key="'page-' + n" class="page-item" :class="{ active: n === currentPage }">
            <a :href="pageHref(n)" class="page-link" :aria-current="n === currentPage ? 'page' : undefined" @click.prevent="goToPage(n)">{{ n }}</a>
          </li>
          <li class="page-item" :class="{ disabled: currentPage >= totalPages }">
            <a v-if="currentPage < totalPages" :href="pageHref(currentPage + 1)" class="page-link" rel="next" @click.prevent="goToPage(currentPage + 1)">Next</a>
            <span v-else class="page-link">Next</span>
          </li>
        </ul>
      </nav>
    </div>

    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import BlogSearchBanner from "~/components/Blog/BlogSearchBanner.vue";
import BlogCard from "~/components/Blog/BlogCard.vue";

const { $asset } = useNuxtApp()

useHead({
  title: "Finance & Career Blogs | GCC School",
  meta: [
    { name: "description", content: "Stay updated with the GCC School blog. Read expert insights, career guidance, educational trends, and professional tips for accounting and finance students." },

    // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "Finance & Career Blogs | GCC School",
    },
    {
      property: "og:description",
      content:
        "Read expert insights on finance careers, CA, CPA, accounting education, industry trends and professional growth.",
    },
    {
      property: "og:url",
      content: "https://gccschool.com/blogs",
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
      content: "Finance & Career Blogs | GCC School",
    },
    {
      name: "twitter:description",
      content:
        "Read expert insights on finance careers, CA, CPA, accounting education, industry trends and professional growth.",
    },
    {
      name: "twitter:image",
      content:
        $asset('static/images/GCC_OG_IMAGE.png'),
    },
  ],

})

const config = useRuntimeConfig();
const apiBase = config.public.apiBase || '';
const route = useRoute();
const router = useRouter();

const PAGE_SIZE = 12;

// --- Filter State ---
const search = ref("");
const debouncedSearch = ref("");
const ordering = ref("-createdAt"); // Default newest first
const startDate = ref("");
const endDate = ref("");

// Current page comes from the address (/blogs?page=2), so every page has a real,
// server-rendered URL that search engines can follow.
const currentPage = computed(() => {
  const n = parseInt(String(route.query.page ?? "1"), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
});

// Plain <a href> links (not NuxtLink): the router marks "/blogs" as the current page
// on every ?page=N, because it ignores the query when deciding which link is active.
const pageHref = (n) => (n > 1 ? `/blogs?page=${n}` : "/blogs");
const goToPage = (n) => router.push(pageHref(n));

useHead({
  link: [
    {
      rel: "canonical",
      // Each listing page is its own canonical (/blogs, /blogs?page=2 ...)
      href: computed(() => currentPage.value > 1
        ? `https://gccschool.com/blogs?page=${currentPage.value}`
        : "https://gccschool.com/blogs"),
    },
  ],
});

// Back to page 1 when the search or a filter changes
const goToFirstPage = () => {
  if (currentPage.value !== 1) goToPage(1);
};

// Debounce logic for search
let searchTimeout = null;
watch(search, (newVal) => {
  if (searchTimeout) clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    debouncedSearch.value = newVal;
  }, 300);
});

watch([debouncedSearch, ordering, startDate, endDate], () => {
  goToFirstPage();
});

// --- Data Fetching ---
// Awaited so the server waits for the posts and renders them into the HTML.
// (Before, the cards were copied into a local list by a watcher, and watchers do not
// run during server rendering, so the HTML always said "No blogs found".)
const { data: blogsData, pending, error, refresh } = await useFetch(`${apiBase}/api/blog/websiteblogs_list`, {
  key: computed(() => `blogs-list-${debouncedSearch.value}-${ordering.value}-${startDate.value}-${endDate.value}-${currentPage.value}`),
  query: computed(() => ({
    search: debouncedSearch.value,
    ordering: ordering.value,
    start_date: startDate.value,
    end_date: endDate.value,
    page: currentPage.value,
    pageSize: PAGE_SIZE
  })),
  transform: (res) => {
    // Correctly handle the paginated response structure
    const data = res.data || (Array.isArray(res) ? res : []);
    // Extract total results from the pagination object provided by the backend
    const total = res.pagination?.total_results || res.count || res.total || data.length;

    // Keep only what BlogCard renders; full blog content was ~318 KB of page payload
    const cards = data.map(({ id, slug, title, featuredImage, categories, published_at }) => ({
      id, slug, title, featuredImage, categories, published_at,
    }));

    return { data: cards, total };
  }
});

const blogsList = computed(() => blogsData.value?.data || []);
const totalResults = computed(() => blogsData.value?.total || 0);
const totalPages = computed(() => Math.ceil(totalResults.value / PAGE_SIZE));

// Bring the grid into view after moving to another page
watch(currentPage, () => {
  if (import.meta.client) {
    document.getElementById("blogs-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

const handleSearch = () => {
  if (searchTimeout) clearTimeout(searchTimeout);
  debouncedSearch.value = search.value;
  goToFirstPage();
};

const clearFilters = () => {
  if (searchTimeout) clearTimeout(searchTimeout);
  search.value = "";
  debouncedSearch.value = "";
  startDate.value = "";
  endDate.value = "";
  goToFirstPage();
};
</script>

<style scoped>
.mt-n4 {
  margin-top: -3.5rem !important;
}

.filter-container {
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08) !important;
  transition: all 0.3s ease;
}

.filter-label {
  font-size: 11px;
  letter-spacing: 1.2px;
  color: #6c757d !important;
}

.filter-label i {
  color: #f6c026;
  font-size: 14px;
}

.date-group .form-control,
.premium-select {
  border: 1px solid #eee;
  font-size: 14px;
  color: #444;
  height: 42px;
  background-color: #fcfcfc;
}

.date-group .form-control:focus,
.premium-select:focus {
  border-color: #f6c026;
  background-color: #fff;
  box-shadow: none;
}

.input-group-text {
  border: 1px solid #eee;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.reset-btn {
  letter-spacing: 1px;
  transition: color 0.2s;
}

.reset-btn:hover {
  color: #f6c026 !important;
}

.fs-7 { font-size: 0.85rem; }
.fs-8 { font-size: 0.75rem; }

.bg-light {
  background-color: #f8f9fa !important;
}

/* Pagination (brand colours, from the former "Show More" button) */
.blog-pagination .page-link {
  min-width: 42px;
  text-align: center;
  color: #111;
  font-weight: 700;
  border: 1px solid #eee;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.blog-pagination .page-link:hover {
  background-color: #82327c;
  border-color: #82327c;
  color: #fff;
}

.blog-pagination .page-item.active .page-link {
  background-color: #f6c026;
  border-color: #f6c026;
  color: #111;
}

.blog-pagination .page-item.disabled .page-link {
  color: #aaa;
  background-color: #fff;
}

/* Skeleton Loading Styles */
.skeleton-card {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.skeleton-image {
  width: 100%;
  height: 240px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

.skeleton-title {
  height: 24px;
  width: 80%;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

.skeleton-meta {
  height: 16px;
  width: 50%;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
