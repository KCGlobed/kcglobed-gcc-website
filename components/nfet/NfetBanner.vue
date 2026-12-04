<template>
    <section class="nfet-banner">
        <div class="container">
            <div class="row align-items-center">

                <!-- Left Content -->
                <div class="col-lg-6 left-col">

                    <!-- Badge -->
                    <div class="nfet-badge mb-4">
                        India's National Benchmark for Global Finance Career Readiness
                    </div>

                    <h1 class="nfet-title mb-4">
                        NFET – National Finance Entrance Test
                    </h1>

                    <!-- Description -->
                    <p class="nfet-desc mb-3">
                        NFET, the National Finance Entrance Test, is GCC School's entrance exam for commerce
                        graduates who want a career in Global Capability Centres. It is an AI-enabled,
                        human-proctored online test run in association with Aon. NFET has 60 multiple-choice
                        questions, lasts 90 minutes and has no negative marking. It is the first step to
                        admission in the <NuxtLink to="/programs/acca" class="nfet-desc-link">ACCA</NuxtLink>,
                        <NuxtLink to="/programs/cpa" class="nfet-desc-link">US CPA</NuxtLink> and
                        <NuxtLink to="/programs/ea" class="nfet-desc-link">Enrolled Agent programs</NuxtLink>.
                    </p>

                    <p class="nfet-desc nfet-read-more mb-5">
                        New to NFET? Read: <NuxtLink to="/blogs/what-is-nfet-exam" class="nfet-desc-link">What is
                            the NFET exam?</NuxtLink>
                    </p>

                    <!-- CTA Button -->
                    <button class="btn-nfet-apply" data-bs-toggle="modal" data-bs-target="#siteApplyNowModal">
                        Apply for NFET
                    </button>
                </div>

                <!-- Right Video Section -->
                <div class="col-lg-6 right-col">
                    <div class="video-wrapper">
                        <div class="video-container" @click="playVideo">
                            <template v-if="!isPlaying">
                                <img :src="$asset('static/images/nitish_sir_thmbnl.jpg')"
                                    alt="Message from the Executive Director on the NFET exam" class="preview-img">
                                <div class="play-overlay">
                                    <div class="play-btn">
                                        <i class="ti ti-player-play-filled"></i>
                                    </div>
                                </div>
                            </template>
                            <video v-else controls autoplay controlsList="nodownload" oncontextmenu="return false;"
                                class="video-player">
                                <source
                                    :src="$asset('static/videos/Nitis%20Sir%20Website%20Video._final_gcc.mp4')"
                                    type="video/mp4">
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- Apply Now: the button above opens the site-wide form (#siteApplyNowModal, layouts/MobileDeviceNavbar.vue) -->
</template>

<script setup lang="ts">
import { ref } from 'vue';

const isPlaying = ref(false);

function playVideo() {
    isPlaying.value = true;
}
</script>

<style scoped>
.nfet-banner {
    background: #200832;
    padding: 60px 0 80px;
    /* min-height: 100vh; */
    display: flex;
    align-items: center;
}

.left-col {
    padding-right: 40px;
}

/* Badge */
.nfet-badge {
    border-radius: 9999px;
    border: 1px solid rgba(249, 115, 22, 0.20);
    background: rgba(249, 115, 22, 0.10);
    color: #FB923C;
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 20px;
    padding: 16px 16px;
    display: inline-block;
}


/* Title */
.nfet-title {
    font-size: 52px;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.15;
}

/* Description */
.nfet-desc {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.75);
    line-height: 1.8;
    max-width: 520px;
}

.nfet-desc-link {
    color: #FB923C;
    text-decoration: underline !important;
}

.nfet-desc-link:hover {
    color: #ffffff;
}

.nfet-read-more {
    font-size: 15px;
}

/* CTA Button */
.btn-nfet-apply {
    display: inline-block;
    border: none;
    background: #D08623;
    border-radius: 9999px;
    box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.10);
    font-size: 16px;
    font-weight: 700;
    padding: 14px 36px;
    text-decoration: none;
    transition: all 0.3s ease;
    letter-spacing: 0.3px;
    color: #fff;
    cursor: pointer;
}

.btn-nfet-apply:hover {
    background-color: #e0952e;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(241, 166, 62, 0.35);
    color: #1a0a2e;
}

/* Video Section */
.right-col {
    display: flex;
    justify-content: center;
    align-items: center;
}

.video-wrapper {
    width: 100%;
    max-width: 480px;


}

.video-container {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    aspect-ratio: 16 / 9;
    box-shadow: -5px -13px 30px rgba(225, 218, 218, 0.35);
    background: #000;
}

.video-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    transition: transform 0.3s ease;
    opacity: 0.85;
}

.video-container:hover .video-thumb {
    transform: scale(1.03);
    opacity: 1;
}

.play-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.play-btn {
    width: 70px;
    height: 70px;
    background-color: #A13E99;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    color: #ffffff;
    box-shadow: 0 0 0 0 rgba(161, 62, 153, 0.4);
    animation: pulse-play 2s infinite;
    transition: all 0.3s ease;
}

.video-container:hover .play-btn {
    transform: scale(1.1);
    background-color: #C436BE;
    color: #ffffff;
    animation: none;
}

.video-player {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

@keyframes pulse-play {
    0% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(161, 62, 153, 0.7);
    }

    70% {
        transform: scale(1);
        box-shadow: 0 0 0 20px rgba(161, 62, 153, 0);
    }

    100% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(161, 62, 153, 0);
    }
}

.video-label {
    font-size: 15px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.85);
    display: flex;
    align-items: center;
    gap: 8px;
}

.watch-icon {
    color: #f1a63e;
    font-size: 12px;
}

/* Responsive */
@media (max-width: 991px) {
    .nfet-banner {
        padding: 80px 0 60px;
    }

    .left-col {
        padding-right: 15px;
        text-align: center;
        margin-bottom: 40px;
    }

    .nfet-title {
        font-size: 38px;
    }

    .nfet-desc {
        max-width: 100%;
        margin: 0 auto 2rem;
    }

    .nfet-badge {
        text-align: center;
    }
}

@media (max-width: 576px) {
    .nfet-banner {
        padding: 60px 0 50px;
    }

    .nfet-title {
        font-size: 30px;
    }
}
</style>