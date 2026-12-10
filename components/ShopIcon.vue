<template>
  <svg xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" viewBox="0 0 24 24" :fill="fill" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'search'"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></template>
    <template v-else-if="name === 'heart'"><path d="M20.8 8.8c0 4.8-8.8 10.2-8.8 10.2S3.2 13.6 3.2 8.8a4.8 4.8 0 0 1 8.8-2.5 4.8 4.8 0 0 1 8.8 2.5Z"/></template>
    <template v-else-if="name === 'bag'"><path d="M4.5 8h15l-1 12h-13l-1-12Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></template>
    <template v-else-if="name === 'menu'"><path d="M3 6h18M3 12h18M3 18h18"/></template>
    <template v-else-if="name === 'close'"><path d="m5 5 14 14M19 5 5 19"/></template>
    <template v-else-if="name === 'arrow'"><path d="M4 12h16m-6-6 6 6-6 6"/></template>
    <template v-else-if="name === 'chevron'"><path d="m6 9 6 6 6-6"/></template>
    <template v-else-if="name === 'plus'"><path d="M5 12h14M12 5v14"/></template>
    <template v-else-if="name === 'minus'"><path d="M5 12h14"/></template>
    <template v-else-if="name === 'trash'"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/></template>
    <template v-else-if="name === 'star'"><path d="m12 2 3.1 6.4 7.1 1-5.1 5 .9 7.1-6-3.3-6 3.3.9-7.1-5.1-5 7.1-1L12 2Z"/></template>
    <template v-else-if="name === 'sliders'"><path d="M4 7h16M4 17h16M9 4v6M15 14v6"/></template>
  </svg>
</template>

<script setup>
defineProps({ name: { type: String, required: true }, size: { type: Number, default: 20 }, fill: { type: String, default: 'none' } })
</script>
