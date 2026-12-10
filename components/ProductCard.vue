<template>
  <article class="surface-card group flex h-full min-w-0 flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(16,37,31,.09)]">
    <div class="relative flex h-[220px] items-center justify-center bg-[#f5f6f5] p-7 sm:h-[235px]">
      <NuxtLink :to="'/products/' + product.id" class="flex h-full w-full items-center justify-center" :aria-label="'View ' + product.title">
        <img :src="product.image" :alt="product.title" class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]" loading="lazy">
      </NuxtLink>
      <button type="button" class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#064e3b] shadow-sm hover:bg-[#dcfce7]" :aria-label="isFavorite(product.id) ? 'Remove from favorites' : 'Add to favorites'" :aria-pressed="isFavorite(product.id)" @click="toggleFavorite(product)">
        <ShopIcon name="heart" :size="18" :fill="isFavorite(product.id) ? 'currentColor' : 'none'" />
      </button>
    </div>
    <div class="flex flex-1 flex-col p-4">
      <p class="text-[10px] font-bold uppercase tracking-[.1em] text-[#047857]">{{ product.category }}</p>
      <NuxtLink :to="'/products/' + product.id" class="mt-2 block hover:text-[#047857]">
        <h3 class="clamp-2 min-h-[2.7rem] text-sm font-extrabold leading-[1.35] text-[#10251f]">{{ product.title }}</h3>
      </NuxtLink>
      <p class="clamp-2 mt-2 min-h-[2.5rem] text-xs leading-5 text-[#64748b]">{{ product.description }}</p>
      <div class="mt-auto pt-3">
        <span v-if="product.rating && Number.isFinite(Number(product.rating.rate))" class="flex items-center gap-1 text-xs font-semibold text-[#52655f]" :aria-label="'Rated ' + product.rating.rate + ' out of 5'">
          <ShopIcon name="star" :size="15" fill="#f6b51b" class="text-[#f6b51b]" /> {{ Number(product.rating.rate).toFixed(1) }}
        </span>
        <span class="mt-1.5 block text-lg font-extrabold text-[#10251f]">{{ money(product.price) }}</span>
      </div>
      <div class="mt-4 grid grid-cols-2 gap-2">
        <NuxtLink :to="'/products/' + product.id" class="btn-outline !min-h-[38px] !px-1 !py-2 !text-[11px]">View details</NuxtLink>
        <button type="button" class="btn-primary !min-h-[38px] !px-1 !py-2 !text-[11px]" @click="addToCart(product)">Add to cart</button>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({ product: { type: Object, required: true } })
const { addToCart, toggleFavorite, isFavorite, money } = useShop()
</script>
