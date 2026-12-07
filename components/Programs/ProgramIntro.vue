<template>
    <section class="program-intro-area">
        <div class="container">
            <div class="program-intro-content mx-auto">
                <slot />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
// Opening paragraph(s) of a program page, shown directly under the hero
// (which holds the page H1). Content is passed in through the default slot.
</script>

<style scoped>
.program-intro-area {
    padding-top: 50px;
    background: #ffffff;
}

.program-intro-content {
    max-width: 900px;
    text-align: center;
}

.program-intro-content :deep(p) {
    font-size: 18px;
    color: #666666;
    line-height: 1.7;
    font-weight: 400;
    margin-bottom: 15px;
}

.program-intro-content :deep(p:last-child) {
    margin-bottom: 0;
}

.program-intro-content :deep(a) {
    color: #B48629;
    font-weight: 600;
}

.program-intro-content :deep(a:hover) {
    text-decoration: underline !important;
}

@media (max-width: 991px) {
    .program-intro-content :deep(p) {
        font-size: 16px;
    }
}

@media (max-width: 767px) {
    .program-intro-content :deep(p) {
        font-size: 15px;
        line-height: 1.6;
    }
}
</style>
