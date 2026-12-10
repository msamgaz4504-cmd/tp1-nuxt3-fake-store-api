<template>
  <div>
    <section class="container-shell grid items-center gap-9 py-12 md:grid-cols-2 md:py-16 lg:gap-16">
      <div class="max-w-xl">
        <p class="eyebrow">About VERDÉ</p>
        <h1 class="display-title mt-5 text-[clamp(3.2rem,5vw,5.2rem)] text-[#10251f]">The art of <span class="text-[#047857]">discovery.</span></h1>
        <p class="mt-6 max-w-lg text-base leading-7 text-[#52655f]">A calm space to browse everyday finds. VERDÉ is a storefront concept that makes exploring the Fake Store API collection feel considered and effortless.</p>
        <NuxtLink to="/products" class="btn-primary mt-7">Explore the collection <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
      <img :src="aboutImage" alt="Laptop and plant in a bright workspace" class="h-[340px] w-full rounded-xl object-cover sm:h-[450px]" fetchpriority="high">
    </section>

    <section class="border-y border-[#e5e7eb] bg-[#f8faf8] py-14 md:py-16" aria-labelledby="concept-title">
      <div class="container-shell">
        <p class="eyebrow">The concept</p>
        <h2 id="concept-title" class="section-title mt-2 max-w-2xl">The details make the difference.</h2>
        <p class="mt-5 max-w-3xl text-base leading-7 text-[#52655f]">We present clothing, jewelry and electronics from a public demo API with room to look closer. Real product imagery and descriptions take the lead; simple tools make it easier to find and revisit what interests you.</p>
        <div class="mt-9 grid gap-4 sm:grid-cols-3">
          <div class="rounded-xl border border-[#e5e7eb] bg-white p-5"><span class="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e8f3eb] text-[#047857]"><ShopIcon name="star" :size="22" /></span><p class="mt-4 text-sm font-extrabold">Real details</p><p class="mt-1 text-xs leading-5 text-[#64748b]">Product information from Fake Store API.</p></div>
          <div class="rounded-xl border border-[#e5e7eb] bg-white p-5"><span class="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e8f3eb] text-[#047857]"><ShopIcon name="search" :size="22" /></span><p class="mt-4 text-sm font-extrabold">Easy to explore</p><p class="mt-1 text-xs leading-5 text-[#64748b]">Browse, search and sort the collection.</p></div>
          <div class="rounded-xl border border-[#e5e7eb] bg-white p-5"><span class="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e8f3eb] text-[#047857]"><ShopIcon name="heart" :size="22" /></span><p class="mt-4 text-sm font-extrabold">Your selection</p><p class="mt-1 text-xs leading-5 text-[#64748b]">Favorites and bag stay in your browser.</p></div>
        </div>
      </div>
    </section>

    <section class="container-shell grid gap-12 py-16 md:grid-cols-2 lg:gap-20" aria-labelledby="collections-title">
      <div>
        <p class="eyebrow">What you will find</p>
        <h2 id="collections-title" class="display-title mt-4 text-[clamp(2.8rem,4vw,4.1rem)] text-[#10251f]">One collection. <span class="text-[#047857]">Many ways in.</span></h2>
        <p class="mt-5 max-w-lg text-base leading-7 text-[#52655f]">Browse all products or start with a category. Search and sort the collection to find the details that matter to you.</p>
        <NuxtLink to="/products" class="btn-outline mt-7">Shop all products <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
      <div class="self-center rounded-xl border border-[#e5e7eb] bg-white px-6">
        <NuxtLink v-for="category in categories" :key="category" :to="{ path: '/products', query: { category } }" class="group flex items-center justify-between border-b border-[#e5e7eb] py-5 text-lg font-bold capitalize text-[#10251f] last:border-0">
          {{ category }} <span class="text-[#047857] transition-transform group-hover:translate-x-1"><ShopIcon name="arrow" :size="18" /></span>
        </NuxtLink>
        <p v-if="categoryError" class="py-5 text-sm text-red-700">Categories are unavailable right now. <button type="button" class="underline" @click="refreshCategories">Try again</button></p>
      </div>
    </section>

    <section class="container-shell grid items-center gap-9 md:grid-cols-2 lg:gap-16" aria-labelledby="philosophy-title">
      <img :src="clothingImage" alt="Neutral clothing arranged on a boutique rack" class="h-[340px] w-full rounded-xl object-cover sm:h-[430px]" loading="lazy">
      <div class="max-w-lg">
        <p class="eyebrow">Our approach</p>
        <h2 id="philosophy-title" class="display-title mt-4 text-[clamp(2.8rem,4vw,4.1rem)] text-[#10251f]">Less noise. <span class="text-[#047857]">More focus.</span></h2>
        <p class="mt-5 text-base leading-7 text-[#52655f]">VERDÉ keeps the experience simple: clear product information, useful search, favorites and a local demo bag. It is a Nuxt 3 course project using Fake Store API, so orders and payments are not processed.</p>
        <NuxtLink to="/products" class="btn-primary mt-7">Discover the products <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const aboutImage = 'https://images.unsplash.com/photo-1675848311787-d2706fce4aed?auto=format&fit=crop&fm=jpg&q=85&w=1400'
const clothingImage = 'https://images.unsplash.com/photo-1603400521630-9f2de124b33b?auto=format&fit=crop&fm=jpg&q=85&w=1800'
const { data: categories, error: categoryError, refresh: refreshCategories } = await useFetch('https://fakestoreapi.com/products/categories', { server: false, default: () => [] })
</script>
