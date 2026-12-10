<template>
  <ClientOnly>
  <div class="container-shell pt-12 md:pt-16">
    <div class="max-w-3xl">
      <p class="eyebrow">The VERDÉ collection</p>
      <h1 class="display-title mt-5 text-[clamp(4.2rem,7vw,7rem)] text-[#103e2e]">Find something <em class="font-normal text-[#168c51]">special.</em></h1>
      <p class="mt-6 max-w-xl text-base leading-8 text-[#52655a]">Browse the complete Fake Store API collection. Discover product details, save your favorites and build a selection of your own.</p>
    </div>
    <div class="mt-12 border-y border-[#dbe4da] py-6">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div class="min-w-0 flex-1">
          <label for="product-search" class="mb-2 block text-xs font-bold uppercase tracking-[.14em] text-[#52655a]">Search products</label>
          <div class="relative max-w-xl">
            <ShopIcon name="search" :size="19" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#6b786f]" />
            <input id="product-search" v-model="search" type="search" class="field !pl-11" placeholder="Search by name, category or description">
          </div>
        </div>
        <div class="w-full sm:w-[230px]">
          <label for="product-sort" class="mb-2 block text-xs font-bold uppercase tracking-[.14em] text-[#52655a]">Sort by</label>
          <select id="product-sort" v-model="sort" class="field">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating-desc">Rating: high to low</option>
          </select>
        </div>
      </div>
      <div class="mt-6 flex flex-wrap gap-2" aria-label="Filter by category">
        <button type="button" class="rounded-full border px-4 py-2 text-xs font-semibold transition-colors" :class="category === '' ? activeFilter : inactiveFilter" :aria-pressed="category === ''" @click="setCategory('')">All products</button>
        <button v-for="item in categories" :key="item" type="button" class="rounded-full border px-4 py-2 text-xs font-semibold capitalize transition-colors" :class="category === item ? activeFilter : inactiveFilter" :aria-pressed="category === item" @click="setCategory(item)">{{ item }}</button>
      </div>
    </div>
    <div class="my-7 flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm text-[#52655a]" role="status">{{ status === 'pending' ? 'Loading products…' : filtered.length + (filtered.length === 1 ? ' product' : ' products') }}</p>
      <button v-if="search || category || sort !== 'featured'" type="button" class="text-xs font-bold text-[#103e2e] underline underline-offset-4" @click="clearFilters">Clear filters</button>
    </div>
    <div v-if="error" class="surface-card px-8 py-16 text-center">
      <h2 class="serif text-3xl font-semibold text-[#103e2e]">Products are unavailable</h2>
      <p class="mt-3 text-sm text-[#6b786f]">The product API could not be reached. Please try again.</p>
      <button type="button" class="btn-primary mt-6" @click="refresh">Try again</button>
    </div>
    <div v-else-if="status === 'pending' || status === 'idle'" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <div v-for="n in 8" :key="n" class="h-[450px] animate-pulse rounded-[1.25rem] bg-[#e9efe6]" />
    </div>
    <div v-else-if="!filtered.length" class="surface-card px-8 py-16 text-center">
      <h2 class="serif text-3xl font-semibold text-[#103e2e]">Nothing matched your search</h2>
      <p class="mt-3 text-sm text-[#6b786f]">Try another term or category.</p>
      <button type="button" class="btn-outline mt-6" @click="clearFilters">Clear filters</button>
    </div>
    <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <ProductCard v-for="product in filtered" :key="product.id" :product="product" />
    </div>
  </div>
  <template #fallback><div class="container-shell min-h-[60vh] pt-16"><div class="h-16 w-1/2 animate-pulse rounded bg-[#e9efe6]" /></div></template>
  </ClientOnly>
</template>

<script setup>
definePageMeta({ layout: 'product' })
const route = useRoute()
const router = useRouter()
const search = ref(typeof route.query.q === 'string' ? route.query.q : '')
const category = ref(typeof route.query.category === 'string' ? route.query.category : '')
const sort = ref('featured')
const activeFilter = 'border-[#103e2e] bg-[#103e2e] text-white'
const inactiveFilter = 'border-[#cbd9cd] bg-white text-[#52655a] hover:border-[#103e2e] hover:text-[#103e2e]'
const { data: products, status, error, refresh } = await useFetch('https://fakestoreapi.com/products', { server: false, default: () => [] })
const { data: categories } = await useFetch('https://fakestoreapi.com/products/categories', { server: false, default: () => [] })
watch(() => route.query.q, value => { search.value = typeof value === 'string' ? value : '' })
watch(() => route.query.category, value => { category.value = typeof value === 'string' ? value : '' })
const setCategory = value => {
  category.value = value
  router.replace({ query: { ...route.query, category: value || undefined } })
}
const clearFilters = () => {
  search.value = ''
  category.value = ''
  sort.value = 'featured'
  router.replace({ query: {} })
}
const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()
  const result = products.value.filter(product =>
    (!category.value || product.category === category.value) &&
    (!term || [product.title, product.description, product.category].some(value => String(value || '').toLowerCase().includes(term)))
  )
  if (sort.value === 'price-asc') result.sort((a, b) => a.price - b.price)
  else if (sort.value === 'price-desc') result.sort((a, b) => b.price - a.price)
  else if (sort.value === 'rating-desc') result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
  return result
})
</script>
