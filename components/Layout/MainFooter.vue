<template>
  <div class="footer-warp ptb-80">
    <div class="container">
      <div class="row g-4">
        <!-- Programs Widget -->
        <div class="col-lg-3 col-sm-12">
          <div class="footer-widget">
            <p class="footer-title">Programs</p>
            <ul class="footer-list">
              <li>
                <NuxtLink to="/programs/acca">ACCA – International Accounting (AEIAP)</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/programs/cpa">US CPA – US Accounting (AEUAP)</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/programs/ea">Enrolled Agent – US Taxation (AEUTP)</NuxtLink>
              </li>
              
              <li>
                <NuxtLink to="/nfet-exam">NFET</NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <!-- Quick Links Widget -->
        <div class="col-lg-5 col-sm-12">
          <div class="footer-widget">
            <p class="footer-title">Quick Links</p>
            <div class="row">
              <div class="col-lg-12">
                <ul class="footer-list footer-links-grid">
                  <li>
                    <NuxtLink to="/">Home</NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/campus-life">Campus Life</NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/about-overview">About Us</NuxtLink>
                  </li>
                  <li><a href="https://www.kcglobed.com/" target="_blank">KC GlobEd</a></li>
                  <li>
                    <NuxtLink to="/campus-ceo/student">Campus CEO</NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/partner-with-us">Corporate Partner</NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/career">Careers</NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/blogs">Blogs</NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/news">News</NuxtLink>
                  </li>
                  <li class="apply-now-li">
                    <button class="footer-apply-btn" @click="openApplyModal">Apply Now</button>
                  </li>
                  <li v-if="isAuthenticated">
                    <NuxtLink to="/myaccount">Profile</NuxtLink>
                  </li>
                  <li v-if="!isAuthenticated">
                    <NuxtLink to="/login">Login</NuxtLink>
                  </li>
                  <li v-else>
                    <a @click="handleLogout" style="cursor: pointer;">Logout</a>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
        <div class="col-lg-4 col-sm-12">
          <div class="footer-widget">
            <p class="footer-title">Subscribe to Our Newsletter</p>
            <div class="footer-form mb-4">
              <form @submit.prevent="subscribe">
                <input v-model="email" type="email" required class="form-control" placeholder="Enter Email Address" />
                <button class="footer-btn" type="submit" :disabled="loading">
                  <span>{{ loading ? "Subscribing..." : "Subscribe Now" }}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-12">
          <div class="company-adrr">
            <div class="footer-info mt-4">
              <div class="row g-4">
                <div class="col-lg-4 col-md-4">
                  <div class="address-item">
                    <p class="address-title text-white mb-2">Visit us</p>
                    <p>Building 9B , 16th Floor , DLF Cyber City , Sector 24 ,<br />
                      Gurugram , Haryana - 122002</p>
                  </div>
                </div>
                <div class="col-lg-4 col-md-4">
                  <!-- <div class="address-item">
                    <h6 class="text-white mb-2">Corporate Office</h6>
                    <p>419-20, 4th Floor, Vipul Plaza,
                      Sector 54, Golf Course Road,<br />Gurugram, Haryana - 122002</p>
                  </div> -->
                </div>

                <div class="col-lg-4 col-md-4">
                  <div class="address-item">
                    <p class="address-title text-white mb-2">Follow Us</p>
                    <ul class="social-list">
                      <li>
                        <a href="https://www.facebook.com/share/187jgT5gev/" target="_blank" class="icon">
                          <img src="~/assets/img/svgs/facebook.svg" alt="GCC School on Facebook" loading="lazy" decoding="async" />
                        </a>
                      </li>
                      <!-- <li>
                        <a href="https://x.com/gccschool2026" target="_blank" class="icon">
                          <img src="~/assets/img/svgs/twitter.svg" alt="GCC School on X (Twitter)" loading="lazy" decoding="async" />
                        </a>
                      </li> -->
                      <li>
                        <a href="https://www.instagram.com/gccschool?igsh=MXQxc2JhazAwcG55cQ==" target="_blank"
                          class="icon">
                          <img src="~/assets/img/svgs/instagram.svg" alt="GCC School on Instagram" loading="lazy" decoding="async" />
                        </a>
                      </li>
                      <li>
                        <a href="https://www.linkedin.com/company/gccschool/" target="_blank" class="icon">
                          <img src="~/assets/img/svgs/linkedin.svg" alt="GCC School on LinkedIn" loading="lazy" decoding="async" />
                        </a>
                      </li>
                      <li>
                        <a href="https://www.youtube.com/@GCCSchool" target="_blank" class="icon">
                          <img src="~/assets/img/svgs/youtube.svg" alt="GCC School on YouTube" loading="lazy" decoding="async" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- The Apply Now button opens the site-wide form (#siteApplyNowModal) rendered once
       in layouts/MobileDeviceNavbar.vue, so the form is not repeated in the HTML here. -->
</template>

<script setup>
import { useAuth } from '~/composables/useAuth'
import { onMounted } from 'vue'

const { isAuthenticated, logout, init } = useAuth()

onMounted(() => {
  init()
})

const handleLogout = () => {
  logout()
  window.location.href = '/login'
}
</script>

<script>
export default {
  name: "MainFooter",
  data() {
    return {
      email: "",
      loading: false,
    };
  },
  methods: {
    async subscribe() {
      if (!this.email) return;

      this.loading = true;
      try {
        const { data, error } = await useFetch('/api/subscribe', {
          method: 'POST',
          body: { email: this.email, referrer: document.referrer || "" }
        });

        if (error.value) {
          alert(error.value.message || "Something went wrong. Please try again.");
        } else {
          alert(data.value.message || "You’re subscribed. Watch your inbox for news and insights");
          this.email = "";
        }
      } catch (err) {
        alert("An error occurred. Please try again.");
        console.error(err);
      } finally {
        this.loading = false;
      }
    },
    async openApplyModal() {
      const { Modal } = await import('bootstrap');
      const el = document.getElementById('siteApplyNowModal');
      if (el) Modal.getOrCreateInstance(el).show();
    }
  }
};
</script>

<style scoped>
/* Footer column labels are <p>, not headings; same look as the global
   ".footer-widget h3" rule (style.css + responsive.css) they replace. */
.footer-widget .footer-title {
  color: var(--white);
  font-family: var(--headingFont);
  font-weight: 700;
  line-height: 1.4;
  font-size: 20px;
  margin-top: 0;
  margin-bottom: 25px;
}

@media only screen and (max-width: 991px) {
  .footer-widget .footer-title {
    font-size: 18px;
    margin-bottom: 15px;
  }
}

.footer-links-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  padding-left: 0;
  list-style: none;
}

.apply-now-li {
  display: flex;
  align-items: center;
}

.footer-apply-btn {
  background: #A13E99;
  border: none;
  border-radius: 6px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  padding: 5px 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: 0.3px;
  display: inline-block;
  width: auto;
}

.footer-apply-btn:hover {
  background: #8b2e87;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(161, 62, 153, 0.35);
}

@media (max-width: 991px) {
  .footer-links-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .apply-now-li {
    grid-column: 2;
  }
}

.footer-info {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 30px;
}

.address-item h6,
.address-item .address-title {
  font-family: var(--headingFont);
  line-height: 1.4;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: #f8ca4d !important;
  /* Premium gold accent */
}

.address-item p {
  font-size: 13px;
  line-height: 1.6;
  color: #c5c5cf;
  margin-bottom: 0;
}

.social-list {
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
  display: flex;
  gap: 12px;
}

.social-list li a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.social-list li a img {
  width: 18px;
  height: 18px;
  filter: brightness(0) invert(1);
  /* Make SVGs white */
  transition: all 0.3s ease;
}

.social-list li a:hover {
  background: var(--primary, #f8ca4d);
  transform: translateY(-3px);
  border-color: var(--primary, #f8ca4d);
}

.social-list li a:hover img {
  filter: brightness(0);
  /* Make icons dark on hover if needed, or keep white */
}

@media (max-width: 991px) {
  .address-item {
    margin-bottom: 30px;
  }
}
</style>
