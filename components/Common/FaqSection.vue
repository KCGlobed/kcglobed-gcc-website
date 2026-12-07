<template>
    <section class="faq-section ptb-100">
        <div class="container">
            <div class="section-title text-center mb-50">
                <span class="subtitle">Got Questions?</span>
                <h2>Frequently Asked <span class="highlight">Questions</span></h2>
                <p>Everything you need to know about GCC School, NFET, and your future career in Global Capability Centres.
                </p>
            </div>

            <div class="faq-container">
                <div class="row">
                    <!-- Categories -->
                    <div class="col-lg-4">
                        <div class="faq-categories">
                            <button v-for="(category, index) in categories" :key="index"
                                :class="['category-btn', { active: activeCategory === index }]"
                                @click="activeCategory = index">
                                <i :class="category.icon"></i>
                                <span>{{ category.name }}</span>
                            </button>
                        </div>
                    </div>

                    <!-- Questions -->
                    <div class="col-lg-8">
                        <div class="faq-accordion">
                            <div v-for="(item, idx) in filteredFaqs" :key="idx"
                                :class="['accordion-item', { active: openIndex === idx }]">
                                <div class="accordion-header" @click="toggleAccordion(idx)">
                                    <span class="question-text">{{ item.question }}</span>
                                    <i class="ti ti-chevron-down icon-arrow"></i>
                                </div>
                                <div class="accordion-content" :style="accordionStyle(idx)">
                                    <div class="content-inner">
                                        <p v-html="item.answer"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { homeFaqs } from '~/utils/homeFaqs';

const activeCategory = ref(0);
const openIndex = ref<number | null>(0);

const categories = [
    { name: 'General & About', icon: 'ti ti-info-circle' },
    { name: 'NFET & Admissions', icon: 'ti ti-user-plus' },
    { name: 'Program & Curriculum', icon: 'ti ti-book' },
    { name: 'Career & Placements', icon: 'ti ti-briefcase' },
    { name: 'Campus & Support', icon: 'ti ti-building' },
];

const faqs = homeFaqs;

const filteredFaqs = computed(() => {
    return faqs.filter(faq => faq.category === activeCategory.value);
});

const toggleAccordion = (index: number) => {
    openIndex.value = openIndex.value === index ? null : index;
};

const accordionStyle = (index: number) => {
    if (openIndex.value === index) {
        // We'll use a rough height or handle it with CSS
        return { maxHeight: '1000px', opacity: 1 };
    }
    return { maxHeight: '0px', opacity: 0 };
};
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

.section-title p {
    font-size: 18px;
    color: #64748b;
    max-width: 600px;
    margin: 0 auto;
}

.faq-categories {
    display: flex;
    flex-direction: column;
    gap: 15px;
    background: #fff;
    padding: 30px;
    border-radius: 24px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.04);
    position: sticky;
    top: 120px;
}

.category-btn {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 18px 24px;
    border: 1px solid #f1f5f9;
    background: #fff;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    text-align: left;
    color: #475569;
    font-weight: 600;
    font-size: 16px;
}

.category-btn i {
    font-size: 22px;
    color: #F1A63E;
    transition: transform 0.3s ease;
}

.category-btn.active {
    background: #0d0d25;
    color: #fff;
    border-color: #0d0d25;
    transform: translateX(10px);
    box-shadow: 10px 10px 20px rgba(13, 13, 37, 0.15);
}

.category-btn.active i {
    color: #F1A63E;
    transform: scale(1.2);
}

.category-btn:hover:not(.active) {
    background: #f8fafc;
    border-color: #F1A63E;
    color: #0d0d25;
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

.accordion-header {
    padding: 28px 35px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    user-select: none;
}

.question-text {
    font-size: 20px;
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

@media (max-width: 991px) {
    .faq-categories {
        flex-direction: row;
        overflow-x: auto;
        padding: 20px;
        margin-bottom: 40px;
        white-space: nowrap;
        gap: 15px;
        position: static;
        box-shadow: none;
        background: transparent;
        padding-left: 0;
        padding-right: 0;
    }
    
    .category-btn {
        padding: 14px 22px;
        flex-shrink: 0;
        transform: none !important;
    }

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

    .content-inner p {
        font-size: 15px;
    }
    
    .icon-arrow {
        width: 32px;
        height: 32px;
        font-size: 18px;
    }
}
</style>
