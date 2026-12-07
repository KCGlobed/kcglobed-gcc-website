<template>
    <div class="ai-program-main ptb-100">
        <div class="container">
            <div class="section-title text-center mb-50">
                <h2 class="title">Nine GCC Career Domains This US CPA Program <span class="highlight">Prepares You For</span></h2>
                <h3 class="sub-title">100% ALIGNED FOR THE GCC NICHE DOMAINS FOR NEXT-GEN PREMIUM CAREERS</h3>
            </div>

            <div class="domains-grid">
                <div v-for="(domain, index) in domains" :key="index"
                    :class="['domain-card', domain.color, { 'centered-card': domain.centered }]">
                    <div class="domain-icon">
                        <img v-if="domain.iconPath" :src="domain.iconPath" class="custom-svg-icon" alt="US Taxation domain icon" />
                        <i v-else :class="domain.icon"></i>
                    </div>
                    <div class="card-footer-text">
                        <h4 class="domain-title" v-html="domain.title"></h4>
                        <p class="domain-subtitle">({{ domain.subtitle }})</p>
                    </div>
                </div>
            </div>
            <span class="source-content">Source: naukri.com</span>
        </div>
    </div>
</template>

<script>
import usTaxationIcon from "~/assets/icon/us_taxation_icon.svg";

export default {
    name: "AIProgram",
    data() {
        return {
            domains: [
                { title: 'Audit &<br>Assurance', icon: 'ti ti-shield-check', subtitle: "110K+ jobs available", color: 'blue' },
                { title: 'Accounting<br>Advisory', icon: 'ti ti-building-bank', subtitle: "235K+ jobs available", color: 'magenta' },
                { title: 'US<br>Taxation', icon: 'ti ti-shield', iconPath: usTaxationIcon, subtitle: "50K+ jobs available", color: 'purple' },
                { title: 'Financial<br>Accounting &<br>Reporting', icon: 'ti ti-file-text', subtitle: "269K+ jobs available", color: 'magenta' },
                { title: 'Management<br>Accounting', icon: 'ti ti-user-cog', subtitle: "224K+ jobs available", color: 'purple' },
                { title: 'Risk<br>Management', icon: 'ti ti-shield', subtitle: "37K+ jobs available", color: 'blue' },
                { title: 'CFO<br>Advisory', icon: 'ti ti-user-search', subtitle: "20K+ jobs available", color: 'blue' },
                { title: 'Transaction<br>Advisory', icon: 'ti ti-coins', subtitle: "11K+ jobs available", color: 'magenta' },
                { title: 'Corporate<br>Governance &<br>Compliance', icon: 'ti ti-gavel', subtitle: "165K+ jobs available", color: 'purple' },
                // { title: 'International<br>Tax Advisory', icon: 'ti ti-calculator', color: 'purple', centered: true },
            ]
        }
    }
};
</script>

<style scoped>
.ai-program-main {
    background-color: #f3f4f6;
}

.section-title {
    margin-bottom: 50px;
}

.title {
    font-size: 32px;
    font-weight: 700;
    color: #0d0d25;
    margin-bottom: 20px;
    text-transform: uppercase;
    position: relative;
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

.source-content {
    display: flex;
    justify-content: flex-end;
    margin-right: 150px;
    font-size: 14px;
    font-weight: 600;
    color: #555;
}

.sub-title {
    font-size: 18px;
    font-weight: 600;
    color: #555;
    text-transform: uppercase;
    max-width: 800px;
    margin: 10px auto 0;
}

.domains-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    max-width: 1000px;
    margin: 0 auto;
}

.domain-card {
    border-radius: 12px;
    padding: 20px;
    color: #fff;
    min-height: 180px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    transition: transform 0.3s ease;
    cursor: pointer;
    position: relative;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.domain-card:hover {
    transform: translateY(-5px);
}

.domain-card.blue {
    background-color: #1d2050;
    /* Navy mapping to blue class */
}

.domain-card.magenta {
    background-color: #ba1b94;
}

.domain-card.purple {
    background-color: #63189f;
}

.centered-card {
    grid-column: 2 / 3;
}

.domain-title {
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    margin: 0;
    line-height: 1.2;
    text-align: left;
}

.domain-subtitle {
    font-size: 14px;
    color: #fff;
    margin: 0;
    line-height: 1.3;
    text-align: left;
    margin-top: 5px;
}

.domain-icon {
    background: #fff;
    border-radius: 6px;
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 20px;
    right: 20px;
}

.domain-icon i {
    font-size: 28px;
}

.custom-svg-icon {
    width: 79px;
    height: 79px;
    object-fit: contain;
}

/* Color icons based on card background */
.domain-card.blue .domain-icon i {
    color: #1d2050;
}

.domain-card.magenta .domain-icon i {
    color: #ba1b94;
}

.domain-card.purple .domain-icon i {
    color: #63189f;
}

.ai-program-bottom-footer {
    max-width: 1000px;
    margin: 50px auto 0;
}

.learning-platform h5 {
    font-size: 18px;
    font-weight: 600;
    margin: 0;
    color: #fff;
    /* Adjusted to be visible on grayish bg if needed, but in image it looks white/light */
    text-shadow: 0 0 1px rgba(0, 0, 0, 0.1);
    color: #eee;
}

.learning-platform span {
    font-size: 14px;
    color: #bbb;
}

.certification-list span {
    font-size: 18px;
    font-weight: 600;
    color: #eee;
    margin-left: 20px;
}

/* Responsive Styles */
@media screen and (max-width: 991px) {
    .domains-grid {
        grid-template-columns: repeat(2, 1fr);
        max-width: 650px;
    }

    .centered-card {
        grid-column: span 1;
    }
}

@media screen and (max-width: 767px) {

    .ai-program-main {
        padding: 40px 0px;
    }

    .section-title {
        margin-bottom: 30px;
    }

    .title {
        font-size: 24px;
    }

    .title::after {
        margin: 8px auto 0;
    }

    .source-content {
        justify-content: flex-start;
    }

    .sub-title {
        font-size: 14px;
    }

    /* .domains-grid {
        grid-template-columns: 1fr;
       
    } */

    .domains-grid {
        grid-template-columns: repeat(2, 1fr);
        max-width: 100%;
    }

    .certification-list {
        text-align: center;
        margin-top: 20px;
    }

    .certification-list span {
        margin: 0 10px;
        display: inline-block;
    }

    .text-end {
        text-align: center !important;
    }

    .learning-platform {
        text-align: center;
    }
}

@media screen and (max-width: 300px) {

    .domains-grid {
        grid-template-columns: repeat(1, 1fr);

    }
}
</style>