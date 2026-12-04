<template>
    <section class="after-nfet">
        <div class="container">
            <h2>What Happens After You Clear NFET</h2>
            <ol class="after-nfet-steps">
                <li v-for="(step, idx) in steps" :key="idx" class="after-nfet-step">
                    <span class="step-number" aria-hidden="true">{{ idx + 1 }}</span>
                    <p><strong>{{ step.label }}:</strong> {{ step.text }}</p>
                </li>
            </ol>
        </div>
    </section>
</template>

<script setup lang="ts">
// Copy from the SEO audit (NFET_Page row 5).
// TODO: add the first step once the result timing is confirmed:
//   { label: 'Result', text: 'you receive your NFET result [within 72 hours / on date].' },
const steps = [
    { label: 'Personal interview', text: 'shortlisted candidates attend a personal interview round.' },
    { label: 'Pre-Placement Offer letter', text: 'selected candidates receive a Pre-Placement Offer letter.' },
    {
        label: 'Admission confirmation',
        text: 'you confirm your seat in one of three programs: ACCA (AEIAP), US CPA (AEUAP) or Enrolled Agent (AEUTP).',
    },
    {
        label: 'Cohort start',
        text: 'your 12-month training begins at the DLF Cyber City campus in Gurugram.',
    },
];
</script>

<style scoped>
.after-nfet {
    background: #F3F3F3;
    padding: 80px 0;
}

.after-nfet h2 {
    color: #393535;
    text-align: center;
    font-family: Inter;
    font-size: 32px;
    font-style: normal;
    font-weight: 700;
    line-height: 48px;
    margin-bottom: 40px;
}

.after-nfet-steps {
    list-style: none;
    padding: 0;
    margin: 0 auto;
    max-width: 860px;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.after-nfet-step {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    background: #ffffff;
    padding: 20px 24px;
    border-radius: 14px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
}

.step-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #6f42c1;
    color: #fff;
    font-weight: 700;
    font-size: 15px;
}

.after-nfet-step p {
    margin: 0;
    color: #231C39;
    font-family: Inter;
    font-size: 16px;
    line-height: 28px;
    padding-top: 2px;
}

@media (max-width: 991px) {
    .after-nfet {
        padding: 40px 0;
    }
}

@media (max-width: 576px) {
    .after-nfet h2 {
        font-size: 24px;
        line-height: 32px;
        margin-bottom: 24px;
    }
}
</style>
