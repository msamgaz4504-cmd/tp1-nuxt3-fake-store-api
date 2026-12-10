<template>
  <ClientOnly>
    <div class="container-shell">
      <section class="relative mt-7 flex min-h-[250px] items-center overflow-hidden rounded-xl bg-[#064e3b] px-7 py-10 text-white sm:px-12">
        <img src="https://images.unsplash.com/photo-1610196600828-517131fddddd?auto=format&fit=crop&fm=jpg&q=85&w=1400" alt="" class="absolute inset-y-0 right-0 h-full w-[57%] object-cover object-[center_70%]" aria-hidden="true">
        <div class="absolute inset-0 bg-gradient-to-r from-[#064e3b] via-[#064e3b]/95 to-[#064e3b]/20" aria-hidden="true" />
        <div class="relative max-w-lg">
          <p class="text-xs font-bold uppercase tracking-[.18em] text-[#bce7ca]">The VERDÉ collection</p>
          <h1 class="display-title mt-3 text-[clamp(2.8rem,5vw,4.4rem)]">Find something special.</h1>
          <p class="mt-4 max-w-md text-sm leading-6 text-[#e2f2e7] sm:text-base">Browse the complete Fake Store API collection. Discover product details, save your favorites and build a selection of your own.</p>
        </div>
      </section>
      <nav class="my-5 flex items-center gap-2 text-xs text-[#64748b]" aria-label="Breadcrumb"><NuxtLink to="/" class="hover:text-[#047857]">Home</NuxtLink><span>›</span><span class="font-semibold text-[#10251f]">Shop</span></nav>

      <div class="grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)]">
        <aside class="min-w-0 lg:border-r lg:border-[#e5e7eb] lg:pr-6" aria-label="Catalog filters">
          <h2 class="border-b border-[#e5e7eb] pb-4 text-lg font-extrabold text-[#10251f]">Filters</h2>
          <p class="mt-5 text-xs font-extrabold uppercase tracking-[.1em] text-[#52655f]">Categories</p>
          <div class="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-start" aria-label="Filter by category">
            <button type="button" class="rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors lg:w-full" :class="category === '' ? activeFilter : inactiveFilter" :aria-pressed="category === ''" @click="setCategory('')">All products</button>
            <button v-for="item in categories" :key="item" type="button" class="rounded-md border px-3 py-2 text-left text-xs font-semibold capitalize transition-colors lg:w-full" :class="category === item ? activeFilter : inactiveFilter" :aria-pressed="category === item" @click="setCategory(item)">{{ item }}</button>
          </div>
        </aside>

        <div class="min-w-0">
          <div class="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p class="text-sm font-bold text-[#10251f]" role="status">{{ status === 'pending' ? 'Loading products…' : filtered.length + (filtered.length === 1 ? ' product' : ' products') }}</p>
            <div class="w-full sm:w-[220px]">
              <label for="product-sort" class="mb-1.5 block text-[11px] font-bold uppercase tracking-[.1em] text-[#64748b]">Sort by</label>
              <select id="product-sort" v-model="sort" class="field !py-2.5">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating-desc">Rating: high to low</option>
              </select>
            </div>
          </div>
          <div class="relative mb-5">
            <ShopIcon name="search" :size="19" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <label for="product-search" class="sr-only">Search products</label>
            <input id="product-search" v-model="search" type="search" class="field !pl-11" placeholder="Search by name, category or description">
          </div>
          <button v-if="search || category || sort !== 'featured'" type="button" class="mb-5 text-xs font-bold text-[#047857] underline underline-offset-4" @click="clearFilters">Clear filters</button>

          <div v-if="error" class="surface-card px-8 py-16 text-center">
            <h2 class="section-title">Products are unavailable</h2>
            <p class="mt-3 text-sm text-[#64748b]">The product API could not be reached. Please try again.</p>
            <button type="button" class="btn-primary mt-6" @click="refresh">Try again</button>
          </div>
          <div v-else-if="status === 'pending' || status === 'idle'" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div v-for="n in 8" :key="n" class="h-[430px] animate-pulse rounded-xl bg-[#f5f6f5]" />
          </div>
          <div v-else-if="!filtered.length" class="surface-card px-8 py-16 text-center">
            <h2 class="section-title">Nothing matched your search</h2>
            <p class="mt-3 text-sm text-[#64748b]">Try another term or category.</p>
            <button type="button" class="btn-outline mt-6" @click="clearFilters">Clear filters</button>
          </div>
          <div v-else class="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
            <ProductCard v-for="product in filtered" :key="product.id" :product="product" />
          </div>
        </div>
      </div>
    </div>
    <template #fallback><div class="container-shell min-h-[60vh] pt-16"><div class="h-16 w-1/2 animate-pulse rounded bg-[#f5f6f5]" /></div></template>
  </ClientOnly>
</template>

<script setup>
definePageMeta({ layout: 'product' })
const route = useRoute()
const router = useRouter()
const search = ref(typeof route.query.q === 'string' ? route.query.q : '')
const category = ref(typeof route.query.category === 'string' ? route.query.category : '')
const sort = ref('featured')
const activeFilter = 'border-[#047857] bg-[#e8f3eb] text-[#064e3b]'
const inactiveFilter = 'border-[#e5e7eb] bg-white text-[#52655f] hover:border-[#047857] hover:text-[#047857]'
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
