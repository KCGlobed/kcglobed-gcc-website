<template>
  <div>
    <LayoutTopHeader />
    <LayoutMainNavbar />

     <EAsEaBanner />
    <ProgramsProgramIntro>
      <p>
        The AI-Enabled US Taxation Professional Program (AEUTP) is GCC School's Enrolled Agent (EA) course for
        commerce graduates. It prepares you for all three parts of the EA exam and adds hands-on training on CCH tax
        software, a British Council certification, a PGCM in Public Accounting from AIMA, and AI and analytics skills.
        Admission is through the <NuxtLink to="/nfet-exam">NFET entrance exam</NuxtLink>.
      </p>
    </ProgramsProgramIntro>
    <ProgramsGovtOnprogram />

    <!-- <ProgramsAIProgram /> -->
    
    <!-- <ProgramsAeiap /> -->
     <EAsEAaeiap />
     <EaCareerPath />
    <!-- <ProgramsIAProgram /> -->
    <EAIAProgram />

    <!-- <ProgramsAccaProgram /> -->
     <EAsEAAccaProgram />
    <!-- <ProgramsAccQualification /> -->
     <EAaccQualification />
     

    <!-- <HomeThreeAboutUniversity />

    <HomeThreeGraduatePrograms />


    <Events />
    <HomeTwoApplyUniversityInEasySteps />
    <NationalExecusive /> -->
    <!-- <ProgramsProgramTimlineTwo /> -->
     <EATimeLine/>

    <!-- <ProgramsProgramTimeLine /> -->
    <!-- <ProgramsTeeeProgram /> -->
     <EABooks />
    <ProgramsLmsProgram />

    <ProgramsProgramFaq :faqs="faqs" id-prefix="ea-faq">
      <p>
        Also explore our <NuxtLink to="/programs/acca">ACCA program</NuxtLink> and
        <NuxtLink to="/programs/cpa">US CPA program</NuxtLink>.
      </p>
    </ProgramsProgramFaq>

    <LayoutMainFooter />
    <LayoutCopyRight />
  </div>
</template>

<script setup lang="ts">
import EAaccQualification from '~/components/EAs/EAaccQualification.vue';
import CareerPath from '~/components/EAs/CareerPath.vue';
import EABooks from '~/components/EAs/EABooks.vue';
import EAIAProgram from '~/components/EAs/EAIAProgram.vue';
import EATimeLine from '~/components/EAs/EATimeLine.vue';
import EaCareerPath from '~/components/EAs/EaCareerPath.vue';

// import { defineComponent } from "vue";

// export default defineComponent({});
const { $asset } = useNuxtApp()

const PAGE_URL = "https://gccschool.com/programs/ea";
const PAGE_H1 = "US Enrolled Agent (EA) Taxation Program (AEUTP)"; // hidden H1 in components/EAs/EaBanner.vue
const PAGE_TITLE = "Enrolled Agent (EA) Course | US Taxation Program (AEUTP)";
const PAGE_DESCRIPTION = "Become a US Enrolled Agent with GCC School's AEUTP program: EA exam preparation, practical US tax training and GCC career support. Apply now.";

// FAQ copy shown on the page; ProgramsProgramFaq also publishes it as FAQPage structured data.
const faqs = [
  {
    question: "What is an Enrolled Agent?",
    answer: "An Enrolled Agent (EA) is a tax professional authorised by the US Internal Revenue Service. An EA can represent taxpayers before the IRS in filing, audits, appeals and compliance matters.",
  },
  {
    question: "What is the AEUTP program?",
    answer: "AEUTP is GCC School's AI-Enabled US Taxation Professional Program. It prepares you for the Enrolled Agent exam and adds CCH tax software training, a British Council 'English for Work' certification, a PGCM in Public Accounting from AIMA, and AI and analytics training.",
  },
  {
    question: "What is the structure of the EA exam?",
    answer: "The EA exam has three parts: Individuals; Businesses; and Representation, Practices and Procedures. Each part has 100 multiple-choice questions.",
  },
  {
    question: "Will I get practical US tax training?",
    answer: "Yes. You train on CCH tax software. The training covers individual and business returns, tax data entry and review, tax calculation and modelling, compliance workflows, error identification and return management.",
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
      content: "https://gccschool.com/programs/ea",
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
      href: "https://gccschool.com/programs/ea",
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
