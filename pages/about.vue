<template>
  <div>
    <section class="container-shell grid items-center gap-10 py-14 md:grid-cols-2 md:py-20 lg:gap-20">
      <div class="max-w-xl">
        <p class="eyebrow">About VERDÉ</p>
        <h1 class="display-title mt-6 text-[clamp(4.3rem,7vw,7rem)] text-[#103e2e]">The art of <em class="font-normal text-[#168c51]">discovery.</em></h1>
        <p class="mt-8 max-w-lg text-lg leading-8 text-[#52655a]">A calm space to browse everyday finds. VERDÉ is a storefront concept that makes exploring the Fake Store API collection feel considered and effortless.</p>
        <NuxtLink to="/products" class="btn-primary mt-8">Explore the collection <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
      <img :src="aboutImage" alt="Clothing displayed in a minimalist boutique" class="h-[400px] w-full rounded-[2rem] object-cover sm:h-[560px]" fetchpriority="high">
    </section>

    <section class="bg-[#e9efe6] py-20 md:py-24" aria-labelledby="concept-title">
      <div class="container-shell grid gap-8 md:grid-cols-[.65fr_1.35fr] md:gap-20">
        <p class="eyebrow pt-3">The concept</p>
        <div>
          <h2 id="concept-title" class="serif max-w-3xl text-5xl font-semibold leading-tight text-[#103e2e] sm:text-6xl">The details make the difference.</h2>
          <p class="mt-7 max-w-2xl text-base leading-8 text-[#52655a]">We present clothing, jewelry and electronics from a public demo API with room to look closer. Real product imagery and descriptions take the lead; simple tools make it easier to find and revisit what interests you.</p>
        </div>
      </div>
    </section>

    <section class="container-shell grid gap-14 py-24 md:grid-cols-2 lg:gap-20" aria-labelledby="collections-title">
      <div>
        <p class="eyebrow">What you will find</p>
        <h2 id="collections-title" class="display-title mt-5 text-[clamp(3.8rem,6vw,6rem)] text-[#103e2e]">One collection. <em class="font-normal text-[#168c51]">Many ways in.</em></h2>
        <p class="mt-7 max-w-lg text-base leading-8 text-[#52655a]">Browse all products or start with a category. Search and sort the collection to find the details that matter to you.</p>
        <NuxtLink to="/products" class="btn-outline mt-8">Shop all products <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
      <div class="space-y-3 self-center">
        <NuxtLink v-for="category in categories" :key="category" :to="{ path: '/products', query: { category } }" class="group flex items-center justify-between border-b border-[#dbe4da] py-5 text-xl font-semibold capitalize text-[#103e2e] sm:text-2xl">
          {{ category }} <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9efe6] transition-colors group-hover:bg-[#103e2e] group-hover:text-white"><ShopIcon name="arrow" :size="17" /></span>
        </NuxtLink>
        <p v-if="categoryError" class="text-sm text-red-700">Categories are unavailable right now. <button type="button" class="underline" @click="refreshCategories">Try again</button></p>
      </div>
    </section>

    <section class="container-shell grid items-center gap-10 md:grid-cols-2 lg:gap-20" aria-labelledby="philosophy-title">
      <img :src="clothingImage" alt="Neutral clothing arranged on a boutique rack" class="h-[390px] w-full rounded-[2rem] object-cover sm:h-[510px]" loading="lazy">
      <div class="max-w-lg">
        <p class="eyebrow">Our approach</p>
        <h2 id="philosophy-title" class="display-title mt-5 text-[clamp(3.8rem,6vw,6rem)] text-[#103e2e]">Less noise. <em class="font-normal text-[#168c51]">More focus.</em></h2>
        <p class="mt-7 text-base leading-8 text-[#52655a]">VERDÉ keeps the experience simple: clear product information, useful search, favorites and a local demo bag. It is a Nuxt 3 course project using Fake Store API, so orders and payments are not processed.</p>
        <NuxtLink to="/products" class="btn-primary mt-8">Discover the products <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const aboutImage = 'https://images.unsplash.com/photo-1750603247133-1fd1b4e4aca4?auto=format&fit=crop&fm=jpg&q=85&w=1400'
const clothingImage = 'https://images.unsplash.com/photo-1603400521630-9f2de124b33b?auto=format&fit=crop&fm=jpg&q=85&w=1800'
const { data: categories, error: categoryError, refresh: refreshCategories } = await useFetch('https://fakestoreapi.com/products/categories', { server: false, default: () => [] })
</script>
