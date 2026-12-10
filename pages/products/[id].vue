<template>
  <div>
    <div v-if="!validId" class="container-shell py-24 text-center">
      <h1 class="serif text-5xl font-semibold text-[#103e2e]">Product not found</h1>
      <p class="mt-4 text-[#6b786f]">This product address is invalid.</p>
      <NuxtLink to="/products" class="btn-primary mt-7">Back to collection</NuxtLink>
    </div>
    <div v-else-if="status === 'pending' || status === 'idle'" class="container-shell grid gap-10 py-12 lg:grid-cols-2">
      <div class="h-[530px] animate-pulse rounded-[1.8rem] bg-[#e9efe6]" />
      <div class="space-y-6 pt-8"><div class="h-4 w-28 animate-pulse rounded bg-[#e9efe6]" /><div class="h-24 w-4/5 animate-pulse rounded bg-[#e9efe6]" /><div class="h-10 w-32 animate-pulse rounded bg-[#e9efe6]" /><div class="h-32 animate-pulse rounded bg-[#e9efe6]" /></div>
    </div>
    <div v-else-if="error || !product || !product.id" class="container-shell py-24 text-center">
      <h1 class="serif text-5xl font-semibold text-[#103e2e]">Product unavailable</h1>
      <p class="mt-4 text-[#6b786f]">This product could not be found or loaded.</p>
      <div class="mt-7 flex justify-center gap-3"><button type="button" class="btn-outline" @click="refresh">Try again</button><NuxtLink to="/products" class="btn-primary">Back to collection</NuxtLink></div>
    </div>
    <ProductDetails v-else :product="product" :similar="similar" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'product' })
const route = useRoute()
const validId = computed(() => /^[1-9]\d*$/.test(String(route.params.id)))
const { data: product, status, error, refresh } = await useFetch(() => 'https://fakestoreapi.com/products/' + route.params.id, { server: false, default: () => null })
const { data: products } = await useFetch('https://fakestoreapi.com/products', { server: false, default: () => [] })
const similar = computed(() => product.value ? products.value.filter(item => item.category === product.value.category && item.id !== product.value.id).slice(0, 4) : [])
</script>
