<template>
  <footer class="mt-20 bg-[#064e3b] text-[#e8f3eb]">
    <div class="container-shell grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr_1.2fr]">
      <div>
        <BrandLogo light />
        <p class="mt-5 max-w-xs text-sm leading-7 text-[#d2e9da]">Everyday essentials, elevated. An editorial storefront concept built with Nuxt 3 and real products from Fake Store API.</p>
      </div>
      <div>
        <p class="mb-5 text-xs font-bold uppercase tracking-[.15em] text-[#a7dbbd]">Explore</p>
        <div class="flex flex-col gap-3 text-sm">
          <NuxtLink to="/" class="hover:text-white">Home</NuxtLink>
          <NuxtLink to="/products" class="hover:text-white">Shop all</NuxtLink>
          <NuxtLink to="/about" class="hover:text-white">About</NuxtLink>
        </div>
      </div>
      <div>
        <p class="mb-5 text-xs font-bold uppercase tracking-[.15em] text-[#a7dbbd]">Categories</p>
        <div class="flex flex-col gap-3 text-sm">
          <NuxtLink v-for="category in categories || []" :key="category" :to="{ path: '/products', query: { category } }" class="capitalize hover:text-white">{{ category }}</NuxtLink>
        </div>
      </div>
      <div>
        <p class="mb-5 text-xs font-bold uppercase tracking-[.15em] text-[#a7dbbd]">A storefront concept</p>
        <p class="text-sm leading-7 text-[#d2e9da]">Cart and favorites are saved in your browser. This demo does not process orders or payments.</p>
      </div>
    </div>
    <div class="border-t border-white/15">
      <div class="container-shell flex flex-col gap-3 py-6 text-xs text-[#bedec9] sm:flex-row sm:justify-between">
        <span>© {{ new Date().getFullYear() }} VERDÉ. Nuxt 3 course project.</span>
        <span>Lifestyle photography: <a class="underline hover:text-white" href="https://unsplash.com/" target="_blank" rel="noopener noreferrer">Unsplash</a>. Products: <a class="underline hover:text-white" href="https://fakestoreapi.com/" target="_blank" rel="noopener noreferrer">Fake Store API</a>.</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { data: categories } = await useFetch('https://fakestoreapi.com/products/categories', { server: false, default: () => [] })
</script>
