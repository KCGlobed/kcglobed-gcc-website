<template>
    <nav :class="[
      'navbar navbar-expand-lg top-navbar first-navbar',
      { sticky: isSticky },
    ]">
      <div class="container-fluid w">
        <NuxtLink class="navbar-brand" to="/">
          <img src="~/assets/Logo/Logo/GCC-School-Logo-White.jpeg" alt="GCC School" style="height: 75px;" />
        </NuxtLink>
        <button class="navbar-toggler home1-one-toggler" type="button"
          @click.prevent="stateStoreInstance.onMobileNavbarShow"
          @touchend.prevent="stateStoreInstance.onMobileNavbarShow"
          style="background: none; border: none; padding: 0; outline: none; box-shadow: none;">
          <span class="burger-menu">
            <span class="top-bar"></span>
            <span class="middle-bar"></span>
            <span class="bottom-bar"></span>
          </span>
        </button>
        <div class="collapse navbar-collapse">
          <ul class="navbar-nav ms-auto">

            <li class="nav-item">
              <NuxtLink to="/" class="nav-link">
                Home
              </NuxtLink>
            </li>
            <li class="nav-item">
              <a href="javascript:void(0)" class="dropdown-toggle nav-link">
                Programs
              </a>
              <ul class="dropdown-menu">
                <li class="nav-item">
                  <NuxtLink to="/programs/acca" class="nav-link">
                    AEIAP
                  </NuxtLink>
                </li>
                <li class="nav-item">
                  <NuxtLink to="/programs/cpa" class="nav-link">
                    AEUAP
                  </NuxtLink>
                </li>
                <li class="nav-item">
                  <NuxtLink to="/programs/ea" class="nav-link">
                    AEUTP
                  </NuxtLink>
                </li>
              </ul>
            </li>
            <li class="nav-item">
              <NuxtLink to="/nfet-exam" class="nav-link">
                NFET Exam
              </NuxtLink>

            </li>
            <!-- <li class="nav-item">
            <NuxtLink to="/admissions" class="nav-link">
              Admission
            </NuxtLink>
          </li> -->
            <li class="nav-item">
              <NuxtLink to="/campus-life" class="nav-link">
                Campus Life
              </NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/blogs" class="nav-link">
                Blogs
              </NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/about-overview" class="nav-link">
                About Us
              </NuxtLink>
            </li>
            <li class="nav-item apply-btn">
              <button class="nav-link apply-now-btn" data-bs-toggle="modal" data-bs-target="#navApplyNowModal">
                Apply Now
              </button>
            </li>


            <!-- <li class="nav-item">
            <NuxtLink to="/contact-us" class="nav-link">
              Contact Us
            </NuxtLink>
          </li> -->
          </ul>
          <div class="others-option d-flex align-items-center">
            <!-- <div class="option-item">
            <div class="search-bar main-menu__search search-toggler" @click="toggleSearch" style="cursor: pointer">
              <div class="search-btn">
                <img src="~/assets/img/svgs/search2.svg" alt="image" loading="lazy" decoding="async" />
              </div>
            </div>
          </div> -->

            <!-- <div class="option-item">
            <button class="btn side-bar-btn" type="button" @click="stateStoreInstance.onSidebarShow">
              <img src="~/assets/img/svgs/menu2.svg" alt="svg" loading="lazy" decoding="async" />
            </button>
          </div> -->
          </div>
        </div>
      </div>

      <!-- Search Dropdown -->
      <div v-if="isSearchVisible" class="search-dropdown-overlay" @click="closeSearch">
        <div class="search-dropdown-container" @click.stop>
          <div class="search-input-wrapper">
            <input ref="searchInput" v-model="searchQuery" type="text" class="search-input"
              placeholder="Search pages, programs, or content..." @input="onSearchInput" />
            <button class="search-close-btn" @click="closeSearch">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                  stroke-linejoin="round" />
              </svg>
            </button>
          </div>

          <div v-if="searchQuery.length > 0" class="search-results">
            <div v-if="filteredResults.length > 0" class="results-list">
              <div v-for="(result, index) in filteredResults" :key="index" class="result-item"
                @click="navigateToResult(result)">
                <div class="result-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M9 12H15M9 16H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L18.7071 8.70711C18.8946 8.89464 19 9.149 19 9.41421V19C19 20.1046 18.1046 21 17 21Z"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <div class="result-content">
                  <div class="result-title">{{ result.title }}</div>
                  <div class="result-description">{{ result.description }}</div>
                </div>
              </div>
            </div>

            <div v-else class="no-results">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <p>No results found for "{{ searchQuery }}"</p>
            </div>
          </div>

          <div v-else class="search-suggestions">
            <h3>Quick Links</h3>
            <div class="suggestions-list">
              <div v-for="(suggestion, index) in quickLinks" :key="index" class="suggestion-item"
                @click="navigateToResult(suggestion)">
                {{ suggestion.title }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Apply Now Modal -->
    <CommonDossierModal modal-id="navApplyNowModal" modal-title="Apply Now"
      subtitle="Enter your details to complete your application" mode="apply" />

</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watch, nextTick } from "vue";
import { useRouter } from "vue-router";
import stateStore from "../../utils/store";

interface SearchResult {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export default defineComponent({
  name: "MainNavbar",
  setup() {
    const router = useRouter();
    const isSticky = ref(false);
    const isSearchVisible = ref(false);
    const searchQuery = ref("");
    const searchInput = ref<HTMLInputElement | null>(null);
    const filteredResults = ref<SearchResult[]>([]);
    const stateStoreInstance = stateStore;

    // Define all searchable content
    const searchableContent: SearchResult[] = [
      {
        title: "Home",
        description: "Return to homepage",
        path: "/",
        keywords: ["main", "homepage", "landing", "मुख्य पृष्ठ", "home", "India’s 1st AI-powered school", "1st AI-powered school", " At GCC School, you don’t just prepare for the corporate world — you enter it.Every session,project, and mentor experience mirrors the way top global firms actually operate.",
          "Build a Global Career in 12 Months",
          "In just 12 months, you’ll transform from graduate to global professional — ready to perform from day one.",
          "Pre-Placement Offer Letter",
          "6-month paid internship along with program",
          "ACCA classroom learning powered by KC GlobEd",
          "British Council - English For Work",
          "AICTE-approved Post-Graduate Certificate in Management (Public Accounting)",
          "MSc Professional Accountancy (University of London)-Optional",
          "Backed by Industry Titans",
          "CRACK NFET AND GET YOUR TICKET",
          "India - GCC Capital of the World",
          "Traditional Pathway vs GCC School Journey",
          "ACCA", "acca", "Acca", "NFET", "Nfet", "nfet", "NFET", "Nfet", "nfet", "12 Months",
          "Globally Recognised Academic Credentials", "Strong theoretical foundation", "Career Commitment & Confidence from Day 1",
          "Get Hired First, Then Trained.", "Real time industry environmental learning",
          "Global Exposure", "Purpose Driven Curriculum", "Industry mentors", "AI- Enabled Learning", "Outcome Based Assessment", "Employability Focused Training"
        ]
      },
      {
        title: "About Us - Overview",
        description: "Learn about our school",
        path: "/about-overview",
        keywords: ["about", "school", "information", "history", "mission", "vision", "values", "हमारे बारे में",
          "Where Potential Becomes Performance", "About GCC School", "The First GCC-Trained Talent Cohort", "GCC School is a career lab for Young Aspiring Professionals (YAPs) ready to build global careers in finance, commerce, and operations.",
          "What is Global Capability Center (GCC)?", "Vision and Mission", "Our Core Values:", "The GCC DNA", "Ethical Practice", "Transparency", "Innovation", "Empathy", "Sustainability", "Social Impact", "Visionary Leadership", "Dr. Kamal Chhabra", "Dr. Kamal Chhabra ", "Prof. (Dr.) Manpreet Singh Manna", "Executive Director", "Our Legacy",
          "Our Mentors"
        ]
      },
      {
        title: "Programs",
        description: "Explore our academic programs",
        path: "/programs",
        keywords: ["courses", "curriculum", "academics", "classes", "subjects", "education", "कार्यक्रम", "पाठ्यक्रम",
          "AEIAP", " AI Enabled International Accounting Professional Program ",
          "Integrated Program Dedicated for GCC", "Global Financial Qualification", "Global Communication Certification", "Executive Management Certification", "Work Experience"
          , "Pathway to Success", "About ACCA", "Exclusive National & International Credentials", "British Council English Certification", "M.Sc. in Professional Accountancy – University of London (Optional)", "PGCM – Public Accounting (AICTE-approved)"
        ]
      },

      {
        title: "Campus Life",
        description: "Student life and activities",
        path: "/campus-life",
        keywords: ["student", "activities", "events", "facilities", "sports", "clubs", "life", "कैंपस जीवन", "Campus Floor Plan",
          "Corporate Classroom", "Open Library", "Cafeteria / Recreation", "Corporate Board Room(Training room)", "Workstation Zone", "Exam Center", "Media Studio", "Industry Leaders' Talks", "GCC Shuttle Service",
          "COMMITTED TO SUSTAINABLE DEVELOPMENT GOALS", "Driving Sustainability Through Education and Employment",
          ""
        ]
      },
      {
        title: "Contact Us",
        description: "Get in touch with us",
        path: "/contact-us",
        keywords: ["contact", "phone", "email", "address", "location", "reach", "संपर्क करें", "Request a callback from our team and a dedicated counsellor from our team will reach out to assess if the program is the correct fit for you."]
      },
      {
        title: "Career",
        description: "Grow With Us",
        path: "/career",
        keywords: ["Grow With Us", "Join our team and help shape the future of education. Apply now!", "Application Form", ""]
      },
      {
        title: "CEO Student",
        description: "CEO Student",
        path: "/campus-ceo/student",
        keywords: ["CEO Student", "CEO Student", "Application Form", "Become a Campus CEO"]
      },
      {
        title: "CEO Faculty",
        description: "CEO Faculty",
        path: "/campus-ceo/faculty",
        keywords: ["CEO Faculty", "CEO Faculty", "Application Form", "Become a Campus CEO"]
      },
      {
        title: "Partner With Us",
        description: "Partner With Us",
        path: "/partner-with-us",
        keywords: ["Partner With Us", "Partner With Us", "Application Form", "Become a Campus CEO"]
      },
      // Add more searchable content as needed
    ];

    const quickLinks: SearchResult[] = [
      { title: "About Us", description: "", path: "/about-overview" },
      { title: "Programs", description: "", path: "/programs" },
      { title: "Contact Us", description: "", path: "/contact-us" },
    ];

    onMounted(() => {
      window.addEventListener("scroll", () => {
        let scrollPos = window.scrollY;
        isSticky.value = scrollPos >= 100;
      });
    });

    const toggleSearch = () => {
      isSearchVisible.value = !isSearchVisible.value;
    };

    const closeSearch = () => {
      isSearchVisible.value = false;
      searchQuery.value = "";
      filteredResults.value = [];
    };

    const onSearchInput = () => {
      if (searchQuery.value.trim() === "") {
        filteredResults.value = [];
        return;
      }

      const query = searchQuery.value.toLowerCase();
      filteredResults.value = searchableContent.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          (item.keywords && item.keywords.some(keyword => keyword.toLowerCase().includes(query)))
      );
    };

    const navigateToResult = (result: SearchResult) => {
      router.push(result.path);
      closeSearch();
    };

    // Focus input when dropdown becomes visible
    watch(isSearchVisible, (newValue) => {
      if (newValue) {
        nextTick(() => {
          searchInput.value?.focus();
        });
      }
    });

    return {
      isSticky,
      isSearchVisible,
      searchQuery,
      searchInput,
      filteredResults,
      quickLinks,
      stateStoreInstance,
      toggleSearch,
      closeSearch,
      onSearchInput,
      navigateToResult,
    };
  },
  methods: {
    scrollToSection(id: any) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
  },
});
</script>

<style>
.navbar {
  background-color: #020103;
  max-height: 90px;
}

.navbar .navbar-nav .nav-item .nav-link {
  color: #fff;
  padding: 10px 20px;
  font-weight: 600;
  font-size: 16px;
}

.navbar .navbar-nav .nav-item .nav-link:not(.dropdown-toggle).active,
.navbar .navbar-nav .nav-item .nav-link:not(.dropdown-toggle).router-link-active {
  color: #fff !important;
  border-radius: 0px;
}

.navbar .navbar-nav .child .nav-link:not(.dropdown-toggle).router-link-active {
  background-color: #8321A5 !important;
}

.navbar .navbar-nav .nav-item .nav-link:not(.dropdown-toggle):hover {
  color: #ffffff !important;
}

@media (min-width: 992px) and (max-width: 1200px) {
  .navbar .navbar-nav .nav-item .nav-link {
    padding-left: 10px;
    padding-right: 10px;
    font-size: 14px;
  }
}

/* Desktop menu: keep every link on one line ("NFET Exam", "Apply Now" used to wrap
   between 992px and 1399px because responsive.css gives each item 36px of margin) */
@media (min-width: 992px) {
  nav.navbar.first-navbar .navbar-nav .nav-item .nav-link,
  nav.navbar.first-navbar .apply-now-btn {
    white-space: nowrap;
  }

  /* never squeeze the logo to make room for the menu */
  nav.navbar.first-navbar .navbar-brand {
    flex-shrink: 0;
  }
}

@media (min-width: 1200px) and (max-width: 1399px) {
  nav.navbar.first-navbar .navbar-nav .nav-item {
    margin-left: 4px !important;
    margin-right: 4px !important;
  }

  nav.navbar.first-navbar .navbar-nav > .nav-item > .nav-link {
    padding-left: 12px !important;
    padding-right: 12px !important;
  }

  nav.navbar.first-navbar .navbar-nav > .nav-item > .nav-link.dropdown-toggle {
    padding-right: 20px !important;
  }
}

@media (min-width: 992px) and (max-width: 1199px) {
  nav.navbar.first-navbar .navbar-nav .nav-item {
    margin-left: 2px !important;
    margin-right: 2px !important;
  }

  nav.navbar.first-navbar .navbar-nav > .nav-item > .nav-link {
    padding-left: 8px !important;
    padding-right: 8px !important;
  }

  nav.navbar.first-navbar .navbar-nav > .nav-item > .nav-link.dropdown-toggle {
    padding-right: 18px !important;
  }

  nav.navbar.first-navbar .apply-now-btn {
    padding: 10px 18px !important;
    letter-spacing: 0.5px;
  }
}

.navbar.sticky {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: #020103;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}

/* The 1200–1399px rule in responsive.css gives every .nav-item an 18px side margin
   with !important, which also indented the items inside the dropdown. */
.navbar.first-navbar .navbar-nav .nav-item .dropdown-menu .nav-item {
  margin-left: 0 !important;
  margin-right: 0 !important;
  border-bottom: none;
}

/* Programs dropdown: same look as the Ambassador dropdown in the top header. */
.navbar.first-navbar .navbar-nav .nav-item .dropdown-menu {
  width: 200px;
  padding: 10px 0;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.navbar.first-navbar .navbar-nav .nav-item .dropdown-menu .nav-item .nav-link {
  padding: 8px 20px;
  border-radius: 0;
  transition: all 0.2s ease;
}

.navbar.first-navbar .navbar-nav .nav-item .dropdown-menu .nav-item .nav-link:hover,
.navbar.first-navbar .navbar-nav .nav-item .dropdown-menu .nav-item .nav-link.router-link-active {
  background-color: #862E84;
  color: #fff !important;
}

/* Search Dropdown Styles */
.search-dropdown-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  display: flex;
  justify-content: center;
  padding-top: 10px;
}

.search-dropdown-container {
  background-color: #fff;
  width: 90%;
  max-width: 600px;
  height: fit-content;
  max-height: 80vh;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  background-color: #fff;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 18px;
  color: #333;
  padding: 8px;
}

.search-input::placeholder {
  color: #999;
}

.search-close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  transition: color 0.2s;
}

.search-close-btn:hover {
  color: #333;
}

.search-results {
  overflow-y: auto;
  max-height: calc(80vh - 80px);
}

.results-list {
  padding: 10px 0;
}

.result-item {
  display: flex;
  align-items: flex-start;
  padding: 16px 20px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.result-item:hover {
  background-color: #f5f5f5;
}

.result-icon {
  margin-right: 12px;
  color: #3D2C5E;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}

.result-content {
  flex: 1;
}

.result-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.result-description {
  font-size: 14px;
  color: #666;
}

.no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #999;
}

.no-results svg {
  margin-bottom: 16px;
}

.no-results p {
  font-size: 16px;
  margin: 0;
}

.search-suggestions {
  padding: 20px;
}

.search-suggestions h3 {
  font-size: 14px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.suggestions-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.suggestion-item {
  padding: 12px 16px;
  cursor: pointer;
  border-radius: 6px;
  transition: background-color 0.2s;
  color: #333;
  font-size: 15px;
}

.suggestion-item:hover {
  background-color: #f5f5f5;
}

/* Fancy Apply Now Button */
.apply-btn {
  display: flex;
  align-items: center;
  justify-content: center;
}

.apply-now-btn {
  background: #A13E99;
  color: #fff !important;
  padding: 10px 25px !important;
  border-radius: 50px !important;
  font-weight: 700 !important;
  text-transform: uppercase;
  font-size: 14px !important;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(241, 166, 62, 0.3);
  transition: all 0.3s ease-in-out !important;
  display: inline-block;
  line-height: normal !important;
}

.apply-now-btn:hover {
  background: #872980;
}

@media (min-width: 992px) {}

@media (max-width: 991px) {
  .apply-now-btn {

    text-align: center;
    width: fit-content;
  }

  .nav-item.apply-btn {
    text-align: center;
  }
}
</style>