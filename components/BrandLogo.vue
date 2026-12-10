<template>
  <NuxtLink to="/" class="inline-flex shrink-0 items-center gap-2.5 text-[#064e3b]" :class="{ '!text-white': light }" aria-label="VERDÉ — Home">
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" class="h-9 w-9 shrink-0">
      <path d="M7 13h22l-1.7 18H8.7L7 13Z" :fill="light ? '#ffffff' : '#064e3b'"/>
      <path d="M12.5 14v-3a5.5 5.5 0 0 1 11 0v3" :stroke="light ? '#ffffff' : '#064e3b'" stroke-width="2.5" stroke-linecap="round"/>
      <path d="m13.5 21 4 4 6-7" :stroke="light ? '#064e3b' : '#ffffff'" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="text-[1.07rem] font-extrabold tracking-[-.04em] sm:text-[1.23rem]">VERDÉ</span>
  </NuxtLink>
</template>

<script setup>
defineProps({ light: { type: Boolean, default: false } })
</script>
