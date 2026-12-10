<template>
  <div>
    <section class="container-shell grid items-center gap-12 py-12 md:grid-cols-2 md:py-20 lg:gap-20">
      <div class="max-w-[620px]">
        <p class="eyebrow">The new everyday · Collection 01</p>
        <h1 class="display-title mt-6 text-[clamp(4.4rem,8vw,8rem)] text-[#103e2e]">Everyday essentials. <em class="font-normal text-[#168c51]">Elevated.</em></h1>
        <p class="mt-8 max-w-[500px] text-base leading-8 text-[#52655a] sm:text-lg">Explore a thoughtfully presented collection of clothing, jewelry, electronics and more. Find your next favorite in one place.</p>
        <div class="mt-9 flex flex-wrap gap-3">
          <NuxtLink to="/products" class="btn-primary">Explore collection <ShopIcon name="arrow" :size="17" /></NuxtLink>
          <NuxtLink to="/about" class="btn-outline">Discover more</NuxtLink>
        </div>
        <div class="mt-12 flex items-center gap-4 border-t border-[#dbe4da] pt-5">
          <span class="h-px w-9 bg-[#168c51]" /><span class="text-[11px] font-semibold uppercase tracking-[.18em] text-[#6b786f]">Curated to discover</span>
        </div>
      </div>
      <div class="relative min-w-0">
        <div class="absolute -right-3 -top-3 hidden h-36 w-36 rounded-full border border-[#cbd9cd] lg:block" aria-hidden="true" />
        <img :src="heroImage" alt="Neutral clothing arranged on a boutique rack" class="relative h-[420px] w-full rounded-[2rem] object-cover object-center shadow-[0_30px_80px_rgba(16,62,46,.12)] sm:h-[560px]" fetchpriority="high">
        <div class="absolute -bottom-6 left-5 rounded-2xl border border-[#e6ebe4] bg-white px-6 py-5 shadow-[0_14px_40px_rgba(16,62,46,.1)] sm:left-[-2rem]">
          <span class="eyebrow !text-[10px]">The VERDÉ edit</span>
          <p class="serif mt-1 text-2xl font-semibold text-[#103e2e]">A fresh perspective.</p>
        </div>
      </div>
    </section>

    <ClientOnly>
    <section class="container-shell pt-24 md:pt-28" aria-labelledby="category-title">
      <div class="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div><p class="eyebrow">Find your fit</p><h2 id="category-title" class="serif mt-2 text-5xl font-semibold text-[#103e2e] sm:text-6xl">Shop by category</h2></div>
        <NuxtLink to="/products" class="text-sm font-semibold text-[#103e2e] hover:underline">View all products <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <p v-if="categoryError || productsError" class="text-sm text-red-700">Categories are unavailable right now. <button type="button" class="underline" @click="retry">Try again</button></p>
      <div v-else-if="categoryStatus === 'pending' || categoryStatus === 'idle' || productsStatus === 'pending' || productsStatus === 'idle'" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="n in 4" :key="n" class="h-[310px] animate-pulse rounded-[1.25rem] bg-[#e9efe6]" />
      </div>
      <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink v-for="category in categories" :key="category" :to="{ path: '/products', query: { category } }" class="surface-card group relative flex h-[310px] flex-col overflow-hidden p-6">
          <div class="flex min-h-0 flex-1 items-center justify-center rounded-xl bg-[#eef2eb] p-5">
            <img v-if="categoryImage(category)" :src="categoryImage(category)" :alt="category" class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy">
          </div>
          <div class="flex items-center justify-between pt-5">
            <span class="text-base font-semibold capitalize text-[#103e2e]">{{ category }}</span>
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9efe6] text-[#103e2e] transition-colors group-hover:bg-[#103e2e] group-hover:text-white"><ShopIcon name="arrow" :size="17" /></span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <section class="container-shell pt-28" aria-labelledby="featured-title">
      <div class="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div><p class="eyebrow">Chosen for you</p><h2 id="featured-title" class="serif mt-2 text-5xl font-semibold text-[#103e2e] sm:text-6xl">Featured pieces</h2></div>
        <NuxtLink to="/products" class="text-sm font-semibold text-[#103e2e] hover:underline">Shop the collection <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <p v-if="productsError" class="text-sm text-red-700">Products are unavailable right now. <button type="button" class="underline" @click="refreshProducts">Try again</button></p>
      <div v-else-if="productsStatus === 'pending' || productsStatus === 'idle'" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><div v-for="n in 4" :key="n" class="h-[430px] animate-pulse rounded-[1.25rem] bg-[#e9efe6]" /></div>
      <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="product in featured" :key="product.id" :product="product" /></div>
    </section>
    </ClientOnly>

    <section class="container-shell grid items-center gap-10 pt-28 md:grid-cols-2 lg:gap-20" aria-labelledby="story-title">
      <img :src="editorialImage" alt="Clothing displayed in a minimalist boutique" class="h-[390px] w-full rounded-[2rem] object-cover sm:h-[510px]" loading="lazy">
      <div class="max-w-lg">
        <p class="eyebrow">The VERDÉ point of view</p>
        <h2 id="story-title" class="display-title mt-5 text-[clamp(3.8rem,6vw,6rem)] text-[#103e2e]">A little more <em class="font-normal text-[#168c51]">thoughtful.</em></h2>
        <p class="mt-7 text-base leading-8 text-[#52655a]">VERDÉ brings the Fake Store API collection into a calm, considered space. Explore real product details, save favorites and keep a selection in your browser.</p>
        <NuxtLink to="/about" class="btn-outline mt-8">About the concept <ShopIcon name="arrow" :size="17" /></NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const heroImage = 'https://images.unsplash.com/photo-1603400521630-9f2de124b33b?auto=format&fit=crop&fm=jpg&q=85&w=1800'
const editorialImage = 'https://images.unsplash.com/photo-1750603247133-1fd1b4e4aca4?auto=format&fit=crop&fm=jpg&q=85&w=1400'
const { data: products, status: productsStatus, error: productsError, refresh: refreshProducts } = await useFetch('https://fakestoreapi.com/products', { server: false, default: () => [] })
const { data: categories, status: categoryStatus, error: categoryError, refresh: refreshCategories } = await useFetch('https://fakestoreapi.com/products/categories', { server: false, default: () => [] })
const featured = computed(() => products.value.slice(0, 4))
const categoryImage = category => products.value.find(product => product.category === category)?.image
const retry = () => { refreshProducts(); refreshCategories() }
</script>
