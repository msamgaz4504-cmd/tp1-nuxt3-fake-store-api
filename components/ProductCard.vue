<template>
  <article class="surface-card group flex h-full min-w-0 flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
    <div class="relative flex h-[230px] items-center justify-center bg-[#eef2eb] p-8 sm:h-[250px]">
      <NuxtLink :to="'/products/' + product.id" class="flex h-full w-full items-center justify-center" :aria-label="'View ' + product.title">
        <img :src="product.image" :alt="product.title" class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]" loading="lazy">
      </NuxtLink>
      <button type="button" class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#103e2e] shadow-sm hover:bg-[#e9efe6]" :aria-label="isFavorite(product.id) ? 'Remove from favorites' : 'Add to favorites'" :aria-pressed="isFavorite(product.id)" @click="toggleFavorite(product)">
        <ShopIcon name="heart" :size="19" :fill="isFavorite(product.id) ? 'currentColor' : 'none'" />
      </button>
    </div>
    <div class="flex flex-1 flex-col p-5">
      <p class="eyebrow !text-[10px]">{{ product.category }}</p>
      <NuxtLink :to="'/products/' + product.id" class="mt-2 block hover:text-[#168c51]">
        <h3 class="clamp-2 min-h-[3.1rem] text-[17px] font-semibold leading-6">{{ product.title }}</h3>
      </NuxtLink>
      <p class="clamp-2 mt-2 min-h-[2.5rem] text-xs leading-5 text-[#6b786f]">{{ product.description }}</p>
      <div class="mt-4 flex items-center justify-between gap-2">
        <span class="text-lg font-bold text-[#103e2e]">{{ money(product.price) }}</span>
        <span v-if="product.rating && Number.isFinite(Number(product.rating.rate))" class="flex items-center gap-1 text-xs font-semibold text-[#415648]" :aria-label="'Rated ' + product.rating.rate + ' out of 5'">
          <ShopIcon name="star" :size="15" fill="#d39b38" class="text-[#d39b38]" /> {{ Number(product.rating.rate).toFixed(1) }}
        </span>
      </div>
      <div class="mt-5 grid grid-cols-2 gap-2">
        <NuxtLink :to="'/products/' + product.id" class="btn-outline !min-h-[42px] !px-2 !py-2 !text-[11px]">View details</NuxtLink>
        <button type="button" class="btn-primary !min-h-[42px] !px-2 !py-2 !text-[11px]" @click="addToCart(product)">Add to cart</button>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({ product: { type: Object, required: true } })
const { addToCart, toggleFavorite, isFavorite, money } = useShop()
</script>
