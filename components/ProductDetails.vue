<template>
  <div class="container-shell pb-4 pt-8 md:pt-12">
    <nav aria-label="Breadcrumb" class="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6b786f]">
      <NuxtLink to="/" class="hover:text-[#103e2e]">Home</NuxtLink><span>/</span>
      <NuxtLink to="/products" class="hover:text-[#103e2e]">Shop</NuxtLink><span>/</span>
      <span class="clamp-2 text-[#103e2e]">{{ product.title }}</span>
    </nav>
    <div class="grid items-start gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)] lg:gap-16">
      <div class="flex min-h-[360px] min-w-0 items-center justify-center rounded-[1.8rem] bg-[#eef2eb] p-8 sm:min-h-[550px] sm:p-12 lg:sticky lg:top-28">
        <img :src="product.image" :alt="product.title" class="max-h-[320px] max-w-full object-contain sm:max-h-[430px]" fetchpriority="high">
      </div>
      <div class="min-w-0 py-1 lg:py-6">
        <p class="eyebrow">{{ product.category }}</p>
        <h1 class="display-title mt-4 text-[clamp(3.4rem,5.4vw,6rem)] text-[#103e2e]">{{ product.title }}</h1>
        <div v-if="product.rating && Number.isFinite(Number(product.rating.rate))" class="mt-6 flex items-center gap-2 text-sm text-[#415648]">
          <ShopIcon name="star" :size="18" fill="#d39b38" class="text-[#d39b38]" />
          <span class="font-bold">{{ Number(product.rating.rate).toFixed(1) }} / 5</span>
          <span v-if="product.rating.count" class="text-[#6b786f]">({{ product.rating.count }} ratings)</span>
        </div>
        <div class="my-7 border-t border-[#dbe4da]" />
        <p class="text-3xl font-semibold tracking-tight text-[#103e2e]">{{ money(product.price) }}</p>
        <p class="mt-6 max-w-xl text-base leading-8 text-[#52655a]">{{ product.description }}</p>
        <div class="mt-9 flex flex-wrap items-center gap-4">
          <div class="flex h-[52px] items-center rounded-full border border-[#cbd9cd] bg-white">
            <button type="button" class="px-4" aria-label="Decrease quantity" :disabled="quantity <= 1" @click="quantity--"><ShopIcon name="minus" :size="17" /></button>
            <span class="min-w-6 text-center text-sm font-bold" aria-live="polite">{{ quantity }}</span>
            <button type="button" class="px-4" aria-label="Increase quantity" :disabled="quantity >= 99" @click="quantity++"><ShopIcon name="plus" :size="17" /></button>
          </div>
          <button type="button" class="btn-primary min-h-[52px] min-w-[190px] flex-1" @click="addToCart(product, quantity)">Add to cart <ShopIcon name="arrow" :size="17" /></button>
          <button type="button" class="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#a9bdaf] text-[#103e2e] hover:bg-[#e9efe6]" :aria-label="isFavorite(product.id) ? 'Remove from favorites' : 'Add to favorites'" :aria-pressed="isFavorite(product.id)" @click="toggleFavorite(product)">
            <ShopIcon name="heart" :size="21" :fill="isFavorite(product.id) ? 'currentColor' : 'none'" />
          </button>
        </div>
        <p class="mt-4 text-xs leading-5 text-[#6b786f]">This is a demo storefront. Checkout and payments are unavailable.</p>
        <div class="mt-10 border-t border-[#dbe4da]">
          <details class="group border-b border-[#dbe4da] py-5" open>
            <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-[#103e2e]">Product information <ShopIcon name="chevron" :size="18" class="transition-transform group-open:rotate-180" /></summary>
            <dl class="mt-5 space-y-3 text-sm leading-6">
              <div class="grid grid-cols-[100px_1fr] gap-3"><dt class="text-[#6b786f]">Category</dt><dd class="capitalize">{{ product.category }}</dd></div>
              <div class="grid grid-cols-[100px_1fr] gap-3"><dt class="text-[#6b786f]">Product ID</dt><dd>{{ product.id }}</dd></div>
            </dl>
          </details>
          <details v-if="product.rating" class="group border-b border-[#dbe4da] py-5">
            <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-[#103e2e]">Customer rating <ShopIcon name="chevron" :size="18" class="transition-transform group-open:rotate-180" /></summary>
            <p class="mt-5 text-sm leading-6 text-[#52655a]">Rated {{ Number(product.rating.rate).toFixed(1) }} out of 5<span v-if="product.rating.count">, based on {{ product.rating.count }} ratings</span>. Rating data is provided by Fake Store API.</p>
          </details>
        </div>
        <NuxtLink to="/products" class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#103e2e] hover:underline"><span aria-hidden="true">←</span> Back to collection</NuxtLink>
      </div>
    </div>
    <section v-if="similar.length" class="mt-24" aria-labelledby="similar-title">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p class="eyebrow">Explore further</p><h2 id="similar-title" class="serif mt-2 text-4xl font-semibold text-[#103e2e] sm:text-5xl">You may also like</h2></div>
        <NuxtLink :to="{ path: '/products', query: { category: product.category } }" class="text-sm font-semibold text-[#103e2e] hover:underline">Explore this category <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="item in similar" :key="item.id" :product="item" /></div>
    </section>
  </div>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true },
  similar: { type: Array, default: () => [] }
})
const quantity = ref(1)
const { addToCart, toggleFavorite, isFavorite, money } = useShop()
</script>
