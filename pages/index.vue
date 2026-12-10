<template>
  <div>
    <section class="container-shell mt-8 grid overflow-hidden rounded-[1.25rem] border border-[#e5e7eb] bg-[#f6faf7] lg:min-h-[510px] lg:grid-cols-[.95fr_1.05fr]">
      <div class="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <p class="inline-flex w-fit rounded-md bg-[#dcfce7] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.09em] text-[#064e3b]">The new everyday · Collection 01</p>
        <h1 class="display-title mt-6 max-w-[590px] text-[clamp(3.2rem,5.2vw,5.6rem)] text-[#10251f]">Everyday essentials. <span class="text-[#047857]">Elevated.</span></h1>
        <p class="mt-6 max-w-[500px] text-base leading-7 text-[#52655f]">Explore a thoughtfully presented collection of clothing, jewelry, electronics and more. Find your next favorite in one place.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink to="/products" class="btn-primary">Explore collection <ShopIcon name="arrow" :size="17" /></NuxtLink>
          <NuxtLink to="/about" class="btn-outline">Discover more</NuxtLink>
        </div>
        <div class="mt-9 flex items-center gap-3 border-t border-[#d8e8dc] pt-5">
          <span class="h-2 w-2 rounded-full bg-[#047857]" /><span class="text-xs font-semibold text-[#52655f]">Curated to discover, easy to explore.</span>
        </div>
      </div>
      <div class="relative min-h-[320px] overflow-hidden bg-[#cce5d1] lg:min-h-full">
        <img :src="heroImage" alt="Woman carrying shopping bags outdoors" class="absolute inset-0 h-full w-full object-cover object-center" fetchpriority="high">
        <div class="absolute bottom-5 left-5 rounded-lg border border-white/70 bg-white/95 px-5 py-3 shadow-sm sm:bottom-7 sm:left-7">
          <span class="text-[10px] font-extrabold uppercase tracking-[.14em] text-[#047857]">The VERDÉ edit</span>
          <p class="mt-1 text-sm font-bold text-[#10251f]">A fresh perspective.</p>
        </div>
      </div>
    </section>

    <div class="container-shell mt-6 grid gap-3 border-y border-[#e5e7eb] py-5 sm:grid-cols-3" aria-label="Store information">
      <div class="flex items-center gap-3"><span class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f3eb] text-[#064e3b]"><ShopIcon name="bag" :size="20" /></span><div><p class="text-sm font-bold">Real products</p><p class="text-xs text-[#64748b]">From Fake Store API</p></div></div>
      <div class="flex items-center gap-3"><span class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f3eb] text-[#064e3b]"><ShopIcon name="heart" :size="20" /></span><div><p class="text-sm font-bold">Saved favorites</p><p class="text-xs text-[#64748b]">Keep your selection locally</p></div></div>
      <div class="flex items-center gap-3"><span class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f3eb] text-[#064e3b]"><ShopIcon name="search" :size="20" /></span><div><p class="text-sm font-bold">Explore with ease</p><p class="text-xs text-[#64748b]">Search and browse by category</p></div></div>
    </div>

    <ClientOnly>
      <section class="container-shell pt-16 md:pt-20" aria-labelledby="category-title">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p class="eyebrow">Find your fit</p><h2 id="category-title" class="section-title mt-2">Shop by category</h2></div>
          <NuxtLink to="/products" class="text-sm font-bold text-[#047857] hover:underline">View all products <span aria-hidden="true">→</span></NuxtLink>
        </div>
        <p v-if="categoryError || productsError" class="text-sm text-red-700">Categories are unavailable right now. <button type="button" class="underline" @click="retry">Try again</button></p>
        <div v-else-if="categoryStatus === 'pending' || categoryStatus === 'idle' || productsStatus === 'pending' || productsStatus === 'idle'" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="n in 4" :key="n" class="h-[245px] animate-pulse rounded-xl bg-[#f5f6f5]" />
        </div>
        <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NuxtLink v-for="category in categories" :key="category" :to="{ path: '/products', query: { category } }" class="group overflow-hidden rounded-xl border border-[#e5e7eb] bg-white transition-shadow hover:shadow-md">
            <div class="flex h-[205px] items-center justify-center bg-[#f5f6f5] p-7">
              <img v-if="categoryImage(category)" :src="categoryImage(category)" :alt="category" class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy">
            </div>
            <div class="flex items-center justify-between px-4 py-3">
              <span class="text-sm font-bold capitalize text-[#10251f]">{{ category }}</span>
              <span class="text-[#047857] transition-transform group-hover:translate-x-1"><ShopIcon name="arrow" :size="16" /></span>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section class="container-shell pt-16 md:pt-20" aria-labelledby="featured-title">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p class="eyebrow">Chosen for you</p><h2 id="featured-title" class="section-title mt-2">Featured pieces</h2></div>
          <NuxtLink to="/products" class="text-sm font-bold text-[#047857] hover:underline">Shop the collection <span aria-hidden="true">→</span></NuxtLink>
        </div>
        <p v-if="productsError" class="text-sm text-red-700">Products are unavailable right now. <button type="button" class="underline" @click="refreshProducts">Try again</button></p>
        <div v-else-if="productsStatus === 'pending' || productsStatus === 'idle'" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><div v-for="n in 4" :key="n" class="h-[430px] animate-pulse rounded-xl bg-[#f5f6f5]" /></div>
        <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="product in featured" :key="product.id" :product="product" /></div>
      </section>
    </ClientOnly>

    <section class="container-shell grid items-center gap-8 pt-20 md:grid-cols-2 lg:gap-16" aria-labelledby="story-title">
      <img :src="editorialImage" alt="Clothing displayed in a minimalist boutique" class="h-[340px] w-full rounded-xl object-cover sm:h-[430px]" loading="lazy">
      <div class="max-w-lg">
        <p class="eyebrow">The VERDÉ point of view</p>
        <h2 id="story-title" class="display-title mt-4 text-[clamp(2.7rem,4vw,4.3rem)]">A little more <span class="text-[#047857]">thoughtful.</span></h2>
        <p class="mt-5 text-base leading-8 text-[#52655f]">VERDÉ brings the Fake Store API collection into a clear, considered space. Explore real product details, save favorites and keep a selection in your browser.</p>
        <NuxtLink to="/about" class="btn-outline mt-7">About the concept <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const heroImage = 'https://images.unsplash.com/photo-1758274251750-e05fd1f788ee?auto=format&fit=crop&fm=jpg&q=85&w=1400'
const editorialImage = 'https://images.unsplash.com/photo-1750603247133-1fd1b4e4aca4?auto=format&fit=crop&fm=jpg&q=85&w=1400'
const { data: products, status: productsStatus, error: productsError, refresh: refreshProducts } = await useFetch('https://fakestoreapi.com/products', { server: false, default: () => [] })
const { data: categories, status: categoryStatus, error: categoryError, refresh: refreshCategories } = await useFetch('https://fakestoreapi.com/products/categories', { server: false, default: () => [] })
const featured = computed(() => products.value.slice(0, 4))
const categoryImage = category => products.value.find(product => product.category === category)?.image
const retry = () => { refreshProducts(); refreshCategories() }
</script>
