<template>
    <section class="nfet-faq">
        <div class="container">
            <div class="text-center mb-5">
                <h2 class="nfet-faq-title">Frequently Asked Questions</h2>
            </div>

            <div class="faq-accordion mx-auto">
                <div v-for="(item, idx) in faqs" :key="idx" :class="['accordion-item', { active: openIndex === idx }]">
                    <h3 class="question-heading">
                        <button type="button" class="accordion-header" :aria-expanded="openIndex === idx"
                            :aria-controls="`nfet-faq-answer-${idx}`" @click="toggle(idx)">
                            <span class="question-text">{{ item.question }}</span>
                            <i class="ti ti-chevron-down icon-arrow" aria-hidden="true"></i>
                        </button>
                    </h3>
                    <div :id="`nfet-faq-answer-${idx}`" class="accordion-content"
                        :style="openIndex === idx ? { maxHeight: '1000px', opacity: 1 } : { maxHeight: '0px', opacity: 0 }">
                        <div class="content-inner">
                            <p>{{ item.answer }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// Questions and answers as written in the SEO audit (NFET_Page rows 29-38).
// FAQ 2 (eligibility), 7 (registration fee) and 8 (result timing) are left out
// until their facts are confirmed: DOB cut-off, fee amount and result timing.
const faqs = [
    {
        question: 'What is the NFET exam?',
        answer: "NFET is the National Finance Entrance Test, GCC School's entrance exam for commerce graduates. It is an AI-enabled, human-proctored online assessment run in association with Aon. It tests readiness for Global Capability Centre roles in audit, assurance, risk management, accounting and tax advisory.",
    },
    {
        question: 'What is the NFET exam pattern?',
        answer: 'NFET has 60 multiple-choice questions to be answered in 90 minutes. There is no negative marking and there are no breaks during the test.',
    },
    {
        question: 'What is the NFET syllabus?',
        answer: 'The syllabus has five sections: Accounting and Finance Fundamentals (30%), English and Business Communication (30%), Auditing and Analytical Reasoning (20%), Quantitative Aptitude (10%), and Business and Economic Awareness (10%).',
    },
    {
        question: 'Can I take NFET from home?',
        answer: 'Yes. NFET is an online test. You need a laptop or desktop with a webcam and microphone, a stable internet connection and an updated Chrome or Edge browser. Mobile phones are not allowed. Sit alone in a quiet, well-lit room and log in 15 minutes before your slot.',
    },
    {
        question: 'Is there negative marking in NFET?',
        answer: 'No. NFET has no negative marking.',
    },
    {
        question: 'What happens after I clear NFET?',
        answer: 'Shortlisted candidates attend a personal interview round. Selected candidates receive a Pre-Placement Offer letter and then confirm admission to the ACCA, US CPA or Enrolled Agent program.',
    },
    {
        question: 'What benefits do NFET candidates get?',
        answer: 'Meritorious candidates receive a British Council Communication Evaluation Kit worth ₹600 at no cost. Candidates who achieve the B2 level get 100% travel reimbursement to DLF Cyber City, Gurugram, for interviews with partner organisations.',
    },
];

const openIndex = ref<number | null>(0);
const toggle = (idx: number) => {
    openIndex.value = openIndex.value === idx ? null : idx;
};

// FAQPage structured data: same questions and answers as shown on the page.
useHead({
    script: [
        {
            key: 'nfet-faq-schema',
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
            }),
        },
    ],
});
</script>

<style scoped>
/* Card look follows the home page FAQ (components/Common/FaqSection.vue). */
.nfet-faq {
    background: #fcfdfe;
    background-image: radial-gradient(#F1A63E 0.5px, transparent 0.5px);
    background-size: 30px 30px;
    padding: 80px 0;
}

.nfet-faq-title {
    color: #0d0d25;
    font-family: Inter;
    font-size: 32px;
    font-weight: 700;
    line-height: 48px;
}

.faq-accordion {
    max-width: 900px;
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
    background: transparent;
    border: none;
    text-align: left;
    padding: 24px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    user-select: none;
}

.question-text {
    font-size: 19px;
    font-weight: 700;
    color: #0d0d25;
    line-height: 1.5;
    padding-right: 25px;
}

.icon-arrow {
    font-size: 24px;
    color: #94a3b8;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    background: #f8fafc;
    min-width: 40px;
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
    padding: 0 32px 28px 32px;
}

.content-inner p {
    color: #475569;
    line-height: 1.8;
    font-size: 16px;
    margin: 0;
}

@media (max-width: 768px) {
    .nfet-faq {
        padding: 40px 0;
    }

    .nfet-faq-title {
        font-size: 24px;
        line-height: 32px;
    }

    .accordion-header {
        padding: 20px;
    }

    .question-text {
        font-size: 17px;
        padding-right: 15px;
    }

    .content-inner {
        padding: 0 20px 20px 20px;
    }
}
</style>
