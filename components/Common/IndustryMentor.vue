<template>
  <div class="mentors-and-campus-wrapper">
    <div v-if="showMentors" class="think-tank-area ptb-100">
      <div class="container-fluid w">
        <div class="section-title text-center mb-50">
          <h2 class="title">Our Distinguished Industry Mentors</h2>
          <!-- <p class="max-600 mx-auto">Our Industry Mentors are seasoned professionals who provide invaluable
              guidance and real-world insights to bridge the gap between academia and industry.</p> -->
        </div>

        <div class="mentor-carousel-container">
          <div class="mentor-scroll-wrapper" ref="mentorGridRef" @scroll="checkScroll">
            <div v-for="(img, index) in images" :key="index" class="mentor-card-item">
              <a :href="img.link" target="_blank">
                <div class="image-box">
                  <img :src="img.img" alt="Industry Mentor" class="img-fluid" loading="lazy" decoding="async" @load="checkScroll">
                </div>
              </a>
            </div>
          </div>
          
          <!-- Left Scroll Button -->
          <button 
            v-show="showLeftArrow" 
            class="scroll-btn left-btn" 
            @click="scroll('left')" 
            aria-label="Scroll Left"
          >
            <i class="ti ti-chevron-left"></i>
          </button>

          <!-- Right Scroll Button -->
          <button 
            v-show="showRightArrow" 
            class="scroll-btn right-btn" 
            @click="scroll('right')" 
            aria-label="Scroll Right"
          >
            <i class="ti ti-chevron-right"></i>
          </button>

          <!-- Pagination Dots (Mobile Only) -->
          <div class="mentor-dots-wrapper">
            <span 
              v-for="dotIndex in 5" 
              :key="dotIndex" 
              :class="['dot-indicator', { active: activeIndex === dotIndex - 1 }]"
              @click="scrollToPage(dotIndex - 1)"
            ></span>
          </div>
        </div>
      </div>
    </div>

    <!-- Campus DLF Cyber City Section -->
    <div class="campus-section ptb-100">
      <div class="container">
        <div class="row align-items-center g-5">
          <!-- Left Content -->
          <div class="col-lg-6 col-12 text-start">
            <div class="campus-info">
              <span class="gold-tag">EXPLORE OUR CAMPUS</span>
              <h2 class="campus-heading mt-2">Experience Campus Life at the Heart of India's Corporate Hub</h2>
              <p class="campus-desc mt-3">
                Located at Building 9B, DLF Cyber City, Gurugram, GCC School places students in one of India's leading
                corporate business districts, offering an environment that brings them closer to the professional
                world they aspire to enter.
              </p>
              <div class="d-flex flex-wrap gap-3 mt-4">
                <!-- <button class="btn btn-gold">
                  Book A Campus Visit <i class="ti ti-arrow-right ms-2"></i>
                </button> -->
                <NuxtLink to="/campus-life" class="btn btn-outline-meet">
                  View Gallery
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Right Video Box (same design as "The Vision Behind GCC School" video) -->
          <div class="col-lg-6 col-12">
            <div class="video-box-wrapper">
              <div class="video-section shadow-lg">
                <div class="video-container">
                  <video ref="campusVideo" controls muted loop preload="none" controlsList="nodownload" oncontextmenu="return false;"
                    class="w-100 h-100" @play="isCampusVideoPlaying = true" @pause="isCampusVideoPlaying = false"
                    style="object-fit: cover; background: #0b0b1a;">
                    <source :src="campusVideoUrl" type="video/mp4">
                    Your browser does not support the video tag.
                  </video>

                  <!-- Custom Play Overlay (visible before play) -->
                  <div v-if="!isCampusVideoPlaying" class="play-overlay d-flex align-items-center px-lg-4 px-3"
                    @click="playCampusVideo">
                    <div class="play-btn-circle me-lg-4 me-3">
                      <i class="ti ti-player-play-filled"></i>
                    </div>
                  </div>

                  <!-- Thumbnail Mask (visible before play) -->
                  <img v-if="!isCampusVideoPlaying" :src="campusImg" class="video-poster-img" @click="playCampusVideo"
                    alt="Play the A Day at GCC School campus video" loading="lazy" decoding="async">
                </div>
              </div>
              <!-- Decorative shapes -->
              <div class="decor-shape shape-1"></div>
              <div class="decor-shape shape-2"></div>
              <div class="decor-shape shape-3"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
// Campus classroom photo, used as the video thumbnail
import campusImg from '@/assets/newimages/campus-1.png';

// Campus video (replaces the old image slider); plays the same way as the "Vision Behind GCC School" video
const campusVideoUrl = 'https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/videos/29%20sep_Day%20at%20GCC_re%20edit.mp4';
const campusVideo = ref<HTMLVideoElement | null>(null);
const isCampusVideoPlaying = ref(false);

function playCampusVideo() {
  const video = campusVideo.value;
  if (!video) return;
  if (video.paused) {
    video.play();
    isCampusVideoPlaying.value = true;
  } else {
    video.pause();
    isCampusVideoPlaying.value = false;
  }
}

const images = [
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051456%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051456%20(1)%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051457%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051456%20(2)%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2049920%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051456%20(4)%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051456%20(5)%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051456%20(6)%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051456%20(7).png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051457%20(1)%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Frame%2051457%20(2)%201.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
    {
        img: "https://pub-1c3aa4d882c24d66ac8e49a3fe6fbb71.r2.dev/static/images/Murli_Mohan.png",
        link: "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/"
    },
]

// Pages that show mentors elsewhere (e.g. the home page faculty tabs) can hide this carousel.
withDefaults(defineProps<{ showMentors?: boolean }>(), { showMentors: true });

const mentorGridRef = ref<HTMLElement | null>(null);
const showLeftArrow = ref(false);
const showRightArrow = ref(true);
const activeIndex = ref(0);

const scroll = (direction: 'left' | 'right') => {
  const container = mentorGridRef.value;
  if (!container) return;

  const isMobile = window.innerWidth <= 767;
  const cardWidth = isMobile ? 240 : 350; 
  const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
  
  container.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
};

const scrollToPage = (index: number) => {
  const container = mentorGridRef.value;
  if (!container) return;

  const cardWidth = 240; // 230px card width + 10px column gap
  container.scrollTo({
    left: index * cardWidth,
    behavior: 'smooth'
  });
};

const checkScroll = () => {
  const container = mentorGridRef.value;
  if (!container) return;
  
  showLeftArrow.value = container.scrollLeft > 10;
  
  const maxScroll = container.scrollWidth - container.clientWidth;
  if (maxScroll <= 0) {
    showRightArrow.value = images.length > 2;
  } else {
    showRightArrow.value = container.scrollLeft < maxScroll - 10;
  }

  // Calculate active index on mobile scroll
  const cardWidth = 240;
  activeIndex.value = Math.min(
    Math.round(container.scrollLeft / cardWidth),
    4
  );
};

onMounted(() => {
  setTimeout(() => {
    checkScroll();
  }, 500);
});
</script>

<style scoped>
.think-tank-area {
    background: #1E1E1E;
    overflow: hidden;
}

.section-title {
    margin-bottom: 50px;

}

.title {
    font-size: 32px;
    font-weight: 700;
    color: white;
    margin-bottom: 20px;
    /* text-transform: uppercase; */
}

.title::after {
    content: "";
    display: block;
    width: 70px;
    height: 4px;
    background: #F1A63E;
    margin: 15px auto 0;
    border-radius: 10px;
}

.highlight {
    color: #F1A63E;
}

.section-title p {
    color: #4b5563;
    font-size: 16px;
    line-height: 1.6;
}

.max-600 {
    max-width: 600px;
}

.mx-auto {
    margin-left: auto;
    margin-right: auto;
}

.image-box {
    padding: 15px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.image-box img {
    max-width: 100%;
    height: auto;
    transition: all 0.3s ease;
}

.campus-img {
  border-radius: 30px;
}

/* Campus Right Video Box (same styles as the "Vision Behind GCC School" video) */
.video-box-wrapper {
  position: relative;
  padding: 20px;
  z-index: 1;
}

.video-section {
  position: relative;
  width: 100%;
  /* Portrait card: capped width keeps the 9:16 video at a sensible height, centred in the column */
  max-width: 320px;
  margin: 0 auto;
  border-radius: 20px;
  overflow: hidden;
  background: #000;
  z-index: 2;
  transition: transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.video-section:hover {
  transform: translateY(-4px);
}

.video-container {
  position: relative;
  width: 100%;
  padding-bottom: 177.78%;
  /* 9:16, matching the campus video (1080 x 1920 portrait) so nothing is cropped */
  background: #0b0b1a;
}

.video-container video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.video-poster-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 3;
  cursor: pointer;
  transition: all 0.5s ease;
}

.video-section:hover .video-poster-img {
  transform: scale(1.03);
}

.play-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.45);
  z-index: 4;
  cursor: pointer;
}

.play-overlay:hover {
  background: rgba(0, 0, 0, 0.55);
}

.play-btn-circle {
  width: 60px;
  height: 60px;
  background: #A13E99;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  box-shadow: 0 4px 15px rgba(161, 62, 153, 0.4);
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.play-overlay:hover .play-btn-circle {
  transform: scale(1.1);
  background: #C436BE;
}

/* Decorative Shapes */
.decor-shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  z-index: 0;
}

.shape-1 {
  width: 200px;
  height: 200px;
  background: rgba(161, 62, 153, 0.1);
  top: -50px;
  right: -50px;
}

.shape-2 {
  width: 300px;
  height: 300px;
  background: rgba(255, 192, 101, 0.05);
  bottom: -100px;
  left: -100px;
}

.shape-3 {
  width: 150px;
  height: 150px;
  background: rgba(107, 27, 117, 0.1);
  bottom: 20%;
  right: -30px;
}

@media (max-width: 767px) {
  .play-btn-circle {
    width: 50px;
    height: 50px;
    font-size: 16px;
  }
}

@media (max-width: 575px) {
  .decor-shape {
    display: none;
  }
}

@media (max-width: 991px) {
    .section-title h2 {
        font-size: 28px;
    }
}

/* Campus Section Styles */
.campus-section {
  background-color: #F8F9FA;
  padding: 80px 0;
  border-top: 1px solid #ECECF0;
  overflow: hidden;
}

.gold-tag {
  color: #D5861B;
  font-weight: 700;
  font-size: 24px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  display: block;
}

.campus-heading {
  font-size: 42px;
  font-weight: 800;
  color: #130922;
  line-height: 1.25;
}

.campus-desc {
  font-size: 15px;
  color: #555555;
  line-height: 1.6;
}

.btn-gold {
  background-color: #FFAF3D !important;
  color: #000000 !important;
  font-weight: 700;
  border-radius: 6px;
  padding: 10px 24px;
  font-size: 14px;
  border: none;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}

.btn-gold:hover {
  background-color: #E5A93C !important;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(254, 175, 61, 0.3);
}

.btn-outline-meet {
  background-color: #ffffff !important;
  color: #4A154B !important;
  border: 1.5px solid #4A154B !important;
  font-weight: 700;
  font-size: 14px;
  padding: 10px 24px;
  border-radius: 6px;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}

.btn-outline-meet:hover {
  background-color: rgba(74, 21, 75, 0.05) !important;
  transform: translateY(-2px);
}

/* .campus-img-box img {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
} */

@media (max-width: 575px) {
  .campus-heading {
    font-size: 30px;
  }
}

/* Scroll Carousel Styles */
.mentor-carousel-container {
  position: relative;
  width: 100%;
}

.mentor-scroll-wrapper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.mentor-card-item {
  width: 100%;
}

.mentor-card-item .image-box {
  padding: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.mentor-card-item .image-box img {
  max-width: 100%;
  height: auto;
  transition: all 0.3s ease;
}

.scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #ffffff;
  color: #130922;
  border: 1px solid rgba(0, 0, 0, 0.08);
  display: none; /* Hide on desktop */
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  z-index: 10;
  transition: all 0.3s ease;
}

.scroll-btn:hover {
  background-color: #f8f9fa;
  transform: translateY(-50%) scale(1.05);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.left-btn {
  left: -22px;
}

.right-btn {
  right: -22px;
}

.mentor-dots-wrapper {
  display: none; /* Hide on desktop */
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
}

.dot-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot-indicator.active {
  background-color: #FFAF3D;
  transform: scale(1.2);
}

@media (max-width: 991px) {
  .mentor-scroll-wrapper {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767px) {
  .section-title {
    margin-bottom: 20px !important;
  }

  .mentor-scroll-wrapper {
    display: flex !important;
    flex-flow: column wrap !important;
    height: 308px !important; /* height to fit 2 rows of 140px cards + 8px vertical gap + padding */
    gap: 8px 10px !important; /* row-gap: 8px, column-gap: 10px */
    overflow-x: auto !important;
    scroll-snap-type: x mandatory !important;
    padding: 10px 30px !important;
    margin: 0 -30px !important;
    align-content: flex-start !important;
    justify-content: center !important; /* Centers the 2 rows vertically to keep gaps uniform */
    grid-template-columns: none !important;
  }

  .mentor-card-item {
    height: 140px !important; /* height of cards on mobile */
    flex: 0 0 auto !important;
    width: 230px !important; /* reduced width of cards on mobile */
    scroll-snap-align: center !important;
  }
  
  .mentor-card-item a,
  .mentor-card-item .image-box,
  .mentor-card-item img {
    height: 100% !important;
    width: 100% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    object-fit: contain !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .scroll-btn {
    display: none !important; /* Hide arrows on mobile */
  }

  .mentor-dots-wrapper {
    display: flex !important; /* Show dots on mobile */
  }
}
</style>
