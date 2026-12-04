<template>
    <section class="faq-section ptb-100">
        <div class="container">
            <div class="section-title text-center mb-50">
                <span class="subtitle">Got Questions?</span>
                <h2>Frequently Asked <span class="highlight">Questions</span></h2>
            </div>

            <div class="row justify-content-center">
                <div class="col-lg-10">
                    <div class="faq-accordion">
                        <div v-for="(item, idx) in faqs" :key="idx"
                            :class="['accordion-item', { active: openIndex === idx }]">
                            <h3 class="question-heading">
                                <button type="button" class="accordion-header" :id="`${idPrefix}-q-${idx}`"
                                    :aria-expanded="openIndex === idx" :aria-controls="`${idPrefix}-a-${idx}`"
                                    @click="toggleAccordion(idx)">
                                    <span class="question-text">{{ item.question }}</span>
                                    <i class="ti ti-chevron-down icon-arrow" aria-hidden="true"></i>
                                </button>
                            </h3>
                            <div class="accordion-content" :id="`${idPrefix}-a-${idx}`" role="region"
                                :aria-labelledby="`${idPrefix}-q-${idx}`" :style="accordionStyle(idx)">
                                <div class="content-inner">
                                    <p>{{ item.answer }}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="$slots.default" class="faq-after">
                        <slot />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// FAQ block for the program pages. Styling follows the home page FAQ
// (components/Common/FaqSection.vue), without its category tabs. Each question
// is an H3, and the same question/answer list is published as FAQPage
// structured data, so the markup always matches what is shown on the page.
interface FaqItem {
    question: string;
    answer: string;
}

const props = withDefaults(defineProps<{
    faqs: FaqItem[];
    idPrefix?: string;
}>(), {
    idPrefix: 'program-faq',
});

const openIndex = ref<number | null>(0);

const toggleAccordion = (index: number) => {
    openIndex.value = openIndex.value === index ? null : index;
};

const accordionStyle = (index: number) => {
    if (openIndex.value === index) {
        return { maxHeight: '1000px', opacity: 1 };
    }
    return { maxHeight: '0px', opacity: 0 };
};

useHead({
    script: [
        {
            key: 'faq-schema',
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": props.faqs.map((item) => ({
                    "@type": "Question",
                    "name": item.question,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": item.answer,
                    },
                })),
            }),
        },
    ],
});
</script>

<style scoped>
.faq-section {
    background: #f8faff;
    background-image: radial-gradient(#F1A63E 0.5px, transparent 0.5px);
    background-size: 30px 30px;
    background-color: #fcfdfe;
    padding: 100px 0;
    position: relative;
    overflow: hidden;
}

.subtitle {
    display: inline-block;
    color: #F1A63E;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 3px;
    margin-bottom: 15px;
    font-size: 14px;
    background: rgba(241, 166, 62, 0.1);
    padding: 5px 15px;
    border-radius: 50px;
}

.highlight {
    color: #F1A63E;
    position: relative;
    z-index: 1;
}

.highlight::after {
    content: '';
    position: absolute;
    bottom: 5px;
    left: 0;
    width: 100%;
    height: 12px;
    background: rgba(241, 166, 62, 0.15);
    z-index: -1;
    border-radius: 2px;
}

.section-title h2 {
    font-size: 48px;
    font-weight: 900;
    color: #0d0d25;
    margin-bottom: 20px;
    letter-spacing: -1px;
}

.faq-accordion {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.accordion-item {
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
    border: 1px solid #f1f5f9;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.accordion-item:hover:not(.active) {
    transform: translateY(-2px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05);
    border-color: #e2e8f0;
}

.accordion-item.active {
    border-color: #F1A63E;
    box-shadow: 0 25px 50px -12px rgba(241, 166, 62, 0.12);
}

.question-heading {
    margin: 0;
    font-size: inherit;
    line-height: inherit;
}

.accordion-header {
    width: 100%;
    padding: 28px 35px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    user-select: none;
    background: transparent;
    border: 0;
    text-align: left;
    font: inherit;
}

.question-text {
    font-size: 20px;
    font-weight: 700;
    color: #0d0d25;
    line-height: 1.5;
    padding-right: 25px;
}

.icon-arrow {
    flex-shrink: 0;
    font-size: 24px;
    color: #94a3b8;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    background: #f8fafc;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
}

.accordion-item.active .icon-arrow {
    transform: rotate(180deg);
    color: #fff;
    background: #F1A63E;
}

.accordion-content {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    overflow: hidden;
}

.content-inner {
    padding: 0 35px 35px 35px;
}

.content-inner p {
    color: #475569;
    line-height: 1.8;
    font-size: 17px;
    margin: 0;
    font-weight: 400;
}

.faq-after {
    margin-top: 40px;
    text-align: center;
}

.faq-after :deep(p) {
    color: #475569;
    font-size: 17px;
    line-height: 1.8;
    margin: 0;
}

.faq-after :deep(a) {
    color: #F1A63E;
    font-weight: 600;
}

.faq-after :deep(a:hover) {
    text-decoration: underline !important;
}

@media (max-width: 991px) {
    .section-title h2 {
        font-size: 36px;
    }
}

@media (max-width: 768px) {
    .faq-section {
        padding: 80px 0;
    }

    .section-title h2 {
        font-size: 30px;
    }

    .question-text {
        font-size: 18px;
        padding-right: 15px;
    }

    .accordion-header {
        padding: 20px;
    }

    .content-inner {
        padding: 0 20px 20px 20px;
    }

    .content-inner p,
    .faq-after :deep(p) {
        font-size: 15px;
    }

    .icon-arrow {
        width: 32px;
        height: 32px;
        font-size: 18px;
    }
}
</style>
