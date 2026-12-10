<template>
  <NuxtLink to="/" class="inline-flex shrink-0 items-center gap-2 text-[#103e2e] sm:gap-2.5" :class="{ '!text-white': light }" aria-label="VERDÉ — Home">
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true" class="h-8 w-8 shrink-0 sm:h-[34px] sm:w-[34px]">
      <rect width="34" height="34" rx="11" :fill="light ? '#168c51' : '#103E2E'"/>
      <path d="M7 9.5 16.5 27 27 9.5" stroke="#F8F7F2" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M19.4 18.2c4.1-.5 7-2.9 8.1-7.1-4.6.4-7.4 2.9-8.1 7.1Z" fill="#8FD0A3"/>
    </svg>
    <span class="text-[1.05rem] font-bold tracking-[.12em] sm:text-[1.25rem] sm:tracking-[.14em]">VERDÉ</span>
  </NuxtLink>
</template>

<script setup>
defineProps({ light: { type: Boolean, default: false } })
</script>
