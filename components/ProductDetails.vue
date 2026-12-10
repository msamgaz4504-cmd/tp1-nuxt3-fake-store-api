<template>
  <div class="container-shell pb-4 pt-7 md:pt-9">
    <nav aria-label="Breadcrumb" class="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
      <NuxtLink to="/" class="hover:text-[#047857]">Home</NuxtLink><span>›</span>
      <NuxtLink to="/products" class="hover:text-[#047857]">Shop</NuxtLink><span>›</span>
      <span class="clamp-2 font-semibold text-[#10251f]">{{ product.title }}</span>
    </nav>
    <div class="grid items-start gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,.94fr)] lg:gap-14">
      <div class="flex min-h-[360px] min-w-0 items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#f5f6f5] p-8 sm:min-h-[560px] sm:p-14 lg:sticky lg:top-24">
        <img :src="product.image" :alt="product.title" class="max-h-[320px] max-w-full object-contain sm:max-h-[450px]" fetchpriority="high">
      </div>
      <div class="min-w-0 py-1 lg:py-3">
        <h1 class="display-title text-[clamp(2.5rem,4.2vw,4.1rem)] text-[#10251f]">{{ product.title }}</h1>
        <div v-if="product.rating && Number.isFinite(Number(product.rating.rate))" class="mt-4 flex items-center gap-2 text-sm text-[#52655f]">
          <ShopIcon name="star" :size="18" fill="#f6b51b" class="text-[#f6b51b]" />
          <span class="font-extrabold text-[#10251f]">{{ Number(product.rating.rate).toFixed(1) }} / 5</span>
          <span v-if="product.rating.count" class="text-[#64748b]">({{ product.rating.count }} ratings)</span>
        </div>
        <p class="mt-5 text-3xl font-extrabold tracking-tight text-[#064e3b]">{{ money(product.price) }}</p>
        <p class="mt-4 inline-flex rounded-md bg-[#dcfce7] px-3 py-1.5 text-xs font-bold capitalize text-[#064e3b]">{{ product.category }}</p>
        <p class="mt-5 max-w-xl text-sm leading-7 text-[#52655f] sm:text-base">{{ product.description }}</p>
        <p class="mt-7 text-xs font-bold text-[#10251f]">Quantity</p>
        <div class="mt-2 flex flex-wrap items-center gap-3">
          <div class="flex h-[48px] items-center rounded-lg border border-[#e5e7eb] bg-white">
            <button type="button" class="px-3 text-[#064e3b]" aria-label="Decrease quantity" :disabled="quantity <= 1" @click="quantity--"><ShopIcon name="minus" :size="17" /></button>
            <span class="min-w-7 text-center text-sm font-bold" aria-live="polite">{{ quantity }}</span>
            <button type="button" class="px-3 text-[#064e3b]" aria-label="Increase quantity" :disabled="quantity >= 99" @click="quantity++"><ShopIcon name="plus" :size="17" /></button>
          </div>
          <button type="button" class="btn-primary min-h-[48px] min-w-[180px] flex-1" @click="addToCart(product, quantity)"><ShopIcon name="bag" :size="18" /> Add to cart</button>
          <button type="button" class="flex h-[48px] w-[48px] items-center justify-center rounded-lg border border-[#9dc8af] text-[#064e3b] hover:bg-[#e8f3eb]" :aria-label="isFavorite(product.id) ? 'Remove from favorites' : 'Add to favorites'" :aria-pressed="isFavorite(product.id)" @click="toggleFavorite(product)">
            <ShopIcon name="heart" :size="21" :fill="isFavorite(product.id) ? 'currentColor' : 'none'" />
          </button>
        </div>
        <p class="mt-3 text-xs leading-5 text-[#64748b]">This is a demo storefront. Checkout and payments are unavailable.</p>
        <div class="mt-8 border-t border-[#e5e7eb]">
          <details class="group border-b border-[#e5e7eb] py-4" open>
            <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-[#10251f]">Product information <ShopIcon name="chevron" :size="18" class="transition-transform group-open:rotate-180" /></summary>
            <dl class="mt-4 space-y-3 text-sm leading-6">
              <div class="grid grid-cols-[100px_1fr] gap-3"><dt class="text-[#64748b]">Category</dt><dd class="capitalize">{{ product.category }}</dd></div>
              <div class="grid grid-cols-[100px_1fr] gap-3"><dt class="text-[#64748b]">Product ID</dt><dd>{{ product.id }}</dd></div>
            </dl>
          </details>
          <details v-if="product.rating" class="group border-b border-[#e5e7eb] py-4">
            <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-[#10251f]">Customer rating <ShopIcon name="chevron" :size="18" class="transition-transform group-open:rotate-180" /></summary>
            <p class="mt-4 text-sm leading-6 text-[#52655f]">Rated {{ Number(product.rating.rate).toFixed(1) }} out of 5<span v-if="product.rating.count">, based on {{ product.rating.count }} ratings</span>. Rating data is provided by Fake Store API.</p>
          </details>
        </div>
        <NuxtLink to="/products" class="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#047857] hover:underline"><span aria-hidden="true">←</span> Back to collection</NuxtLink>
      </div>
    </div>
    <section v-if="similar.length" class="mt-20" aria-labelledby="similar-title">
      <div class="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p class="eyebrow">Explore further</p><h2 id="similar-title" class="section-title mt-2">You may also like</h2></div>
        <NuxtLink :to="{ path: '/products', query: { category: product.category } }" class="text-sm font-bold text-[#047857] hover:underline">Explore this category <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="item in similar" :key="item.id" :product="item" /></div>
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
