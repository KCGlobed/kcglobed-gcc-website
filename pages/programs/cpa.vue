<template>
  <div>
    <LayoutTopHeader />
    <LayoutMainNavbar />
    
    <CpasCpaBanner />
    <ProgramsProgramIntro>
      <p>
        The AI-Enabled US Accounting Professional Program (AEUAP) is GCC School's 12-month US CPA course for commerce
        graduates in India. It prepares you for all four US CPA exam sections and adds a British Council certification,
        a PGCM in Public Accounting from AIMA, and AI and analytics training. Admission is through the
        <NuxtLink to="/nfet-exam">NFET entrance exam</NuxtLink>, and selected candidates receive a Pre-Placement Offer
        letter before training begins.
      </p>
    </ProgramsProgramIntro>
    <ProgramsGovtOnprogram />

    <AICpa />
    <CpasCpaAeiap />
     <CareerPath title-main="US CPA Career Growth " title-highlight="Path" :intro="careerPathIntro"
      alt="US CPA career growth path from associate to finance leader" />

    <CpasIACpa />

    <CpasAccaCpa />

    <CpaAccQualification/>

    <CpasCpaTimelIne/>

    <CpasTeeCpa />
    <ProgramsLmsProgram />

    <ProgramsProgramFaq :faqs="faqs" id-prefix="cpa-faq">
      <p>
        Also explore our <NuxtLink to="/programs/acca">ACCA program</NuxtLink> and
        <NuxtLink to="/programs/ea">Enrolled Agent program</NuxtLink>.
      </p>
    </ProgramsProgramFaq>

    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>

<script setup lang="ts">
import AICpa from '~/components/Cpas/AICpa.vue';
import CpaAccQualification from '~/components/Cpas/CpaAccQualification.vue';
import CareerPath from '~/components/EAs/CareerPath.vue';

// import { defineComponent } from "vue";

// export default defineComponent({});
const { $asset } = useNuxtApp()

const PAGE_URL = "https://gccschool.com/programs/cpa";
const PAGE_H1 = "US CPA Accounting Program (AEUAP)"; // hidden H1 in components/Cpas/CpaBanner.vue
const PAGE_TITLE = "US CPA Course in India for Graduates (AEUAP) | GCC School";
const PAGE_DESCRIPTION = "Prepare for all 4 US CPA exams in GCC School's AI-enabled AEUAP program, with practical accounting training and corporate interviews. Apply now.";

const careerPathIntro = "A US CPA qualifies you for roles in audit and assurance, accounting advisory, US taxation, financial accounting and reporting, management accounting, risk management, CFO advisory, transaction advisory, and corporate governance and compliance.";

// FAQ copy shown on the page; ProgramsProgramFaq also publishes it as FAQPage structured data.
const faqs = [
  {
    question: "What is the AEUAP program?",
    answer: "AEUAP is GCC School's 12-month AI-Enabled US Accounting Professional Program. It prepares you for the US CPA exam and adds a British Council 'English for Work' certification, a PGCM in Public Accounting from AIMA, and AI and analytics training.",
  },
  {
    question: "How many exams are there in US CPA?",
    answer: "There are four sections. Three are core: FAR, AUD and REG. The fourth is a discipline you choose from BAR, ISC and TCP. The four sections take 16 hours in total, and the passing score for each is 75.",
  },
  {
    question: "Am I eligible for US CPA after B.Com?",
    answer: "You need 120 credits to sit the exam. A three-year B.Com or BBA gives 90 credits, so you need a further qualification. A one-year postgraduate diploma in accounting takes you to 120 credits. An M.Com, MBA, CA, CS or CWA takes you to 150 to 180 credits.",
  },
  {
    question: "What do I need to get the US CPA licence?",
    answer: "You need to pass all four exam sections, hold 150 credits, pass the ethics exam and complete 12 months of experience under a US CPA.",
  },
  {
    question: "Which US CPA discipline should I choose?",
    answer: "Choose BAR if you want to work in financial reporting and analysis. Choose ISC if you are interested in information systems, security and SOC engagements. Choose TCP if you want to specialise in tax compliance and planning.",
  },
  {
    question: "How do I apply for the US CPA program at GCC School?",
    answer: "Apply through the NFET entrance exam. After NFET, shortlisted candidates attend a personal interview, and selected candidates receive a Pre-Placement Offer letter before the cohort starts.",
  },
];

useHead({
  title: PAGE_TITLE,
  meta: [
    { name: "description", content: PAGE_DESCRIPTION },
    // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content:
        PAGE_TITLE,
    },
    {
      property: "og:description",
      content:
        PAGE_DESCRIPTION,
    },
    {
      property: "og:url",
      content: "https://gccschool.com/programs/cpa",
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
      content:
        PAGE_TITLE,
    },
    {
      name: "twitter:description",
      content:
        PAGE_DESCRIPTION,
    },
    {
      name: "twitter:image",
      content:
        $asset('static/images/GCC_OG_IMAGE.png'),
    },
  ],

  link: [
    {
      rel: "canonical",
      href: "https://gccschool.com/programs/cpa",
    },
  ],

  script: [
    {
      key: "course-schema",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": PAGE_H1,
        "description": PAGE_DESCRIPTION,
        "url": PAGE_URL,
        "provider": {
          "@type": "EducationalOrganization",
          "name": "GCC School",
          "url": "https://gccschool.com/",
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Onsite",
          "location": "DLF Cyber City, Gurugram",
        },
      }),
    },
  ],
})
</script>
