<template>
  <div>
    <LayoutTopHeader />
    <LayoutMainNavbar />
    <!-- <CommonCommingSoon /> -->
    <ProgramsProgramBanner />
    <ProgramsProgramIntro>
      <p>
        The AI-Enabled International Accounting Professional Program (AEIAP) is GCC School's ACCA course for commerce
        graduates. It combines the ACCA qualification with a British Council certification, a PGCM in Public Accounting
        from AIMA and hands-on AI and analytics training. Eligible commerce graduates can claim five ACCA paper
        exemptions. Admission is through the <NuxtLink to="/nfet-exam">NFET entrance exam</NuxtLink>, and selected
        candidates receive a Pre-Placement Offer letter before training begins.
      </p>
      <p>
        Read <NuxtLink to="/blogs/how-gcc-school-helps-you-get-hired-before-your-training">how GCC School helps you get
          hired before training</NuxtLink>.
      </p>
    </ProgramsProgramIntro>
    <ProgramsGovtOnprogram title-main="India: The GCC " title-highlight="Hub of the World"
      outlook-desc="Projected to rise to 2,200 centres and a $105 billion market valuation by March 2030." />

    <ProgramsAIProgram />
    <ProgramsAeiap />
    <CareerPath title-main="ACCA Career Growth " title-highlight="Path" :intro="careerPathIntro"
      alt="ACCA career growth path from associate to finance leader" />
    <ProgramsIAProgram />

    <ProgramsAccaProgram />
    <ProgramsAccQualification />

    <!-- <HomeThreeAboutUniversity />

    <HomeThreeGraduatePrograms />


    <Events />
    <HomeTwoApplyUniversityInEasySteps />
    <NationalExecusive /> -->
    <ProgramsProgramTimlineTwo />

    <!-- <ProgramsProgramTimeLine /> -->
    <ProgramsTeeeProgram />
    <ProgramsLmsProgram title-main="Features of the GCC School " title-highlight="Learning Platform" />

    <ProgramsProgramFaq :faqs="faqs" id-prefix="acca-faq">
      <p>
        Also explore our <NuxtLink to="/programs/cpa">US CPA program</NuxtLink> and
        <NuxtLink to="/programs/ea">Enrolled Agent program</NuxtLink>.
      </p>
    </ProgramsProgramFaq>

    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>

<script setup lang="ts">
// import { defineComponent } from "vue";
import CareerPath from '~/components/EAs/CareerPath.vue';
// export default defineComponent({});
const { $asset } = useNuxtApp()

const PAGE_URL = "https://gccschool.com/programs/acca";
const PAGE_H1 = "ACCA International Accounting Program (AEIAP)"; // H1 in components/Programs/ProgramBanner.vue
const PAGE_TITLE = "ACCA Course for Commerce Graduates (AEIAP) | GCC School";
const PAGE_DESCRIPTION = "Study ACCA with 5 paper exemptions and AI-enabled learning in GCC School's AEIAP program for commerce graduates in Gurugram. Check eligibility and apply.";

const careerPathIntro = "ACCA prepares you for roles across the finance domains that Global Capability Centres hire for: audit and assurance, accounting advisory, risk management, financial accounting and reporting, management accounting, FP&A, CFO advisory, transaction advisory, and corporate governance and compliance. The graphic below shows how an ACCA professional typically progresses from an entry-level role to a leadership position.";

// FAQ copy shown on the page; ProgramsProgramFaq also publishes it as FAQPage structured data.
const faqs = [
  {
    question: "What is the AEIAP program?",
    answer: "AEIAP is GCC School's AI-Enabled International Accounting Professional Program. It combines the ACCA qualification with a British Council 'English for Work' certification, a PGCM in Public Accounting from AIMA, and training in AI for finance and audit, data analytics, Power BI and advanced Excel.",
  },
  {
    question: "Which ACCA papers are commerce graduates exempt from?",
    answer: "Commerce graduates can claim five exemptions: Business and Technology (BT), Management Accounting (MA), Financial Accounting (FA), Taxation (TX) and Corporate and Business Law (LW). Exemptions are subject to ACCA's assessment of your degree.",
  },
  {
    question: "How many ACCA papers will I study in the program?",
    answer: "With five exemptions, you study four Applied Skills papers (PM, FR, AA and FM) and four Strategic Professional papers (SBR, SBL, AAA and AFM). You also complete the Ethics and Professional Skills module.",
  },
  {
    question: "What does 'Get Hired First, Then Trained' mean?",
    answer: "You first clear the NFET entrance exam and the selection rounds. Selected candidates receive a Pre-Placement Offer letter before the training begins.",
  },
  {
    question: "Is ACCA recognised outside India?",
    answer: "Yes. ACCA is recognised in more than 180 countries. It covers audit, taxation, financial management and corporate governance.",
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
      content: "https://gccschool.com/programs/acca",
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
      href: "https://gccschool.com/programs/acca",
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
