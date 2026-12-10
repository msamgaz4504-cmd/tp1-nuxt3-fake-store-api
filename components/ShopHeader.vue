<template>
  <header class="sticky top-0 z-40 border-b border-[#e2e9e0] bg-[#f8f7f2]/95 backdrop-blur-md">
    <div class="container-shell flex h-[76px] items-center justify-between gap-1.5 sm:gap-4">
      <BrandLogo />
      <nav class="hidden items-center gap-10 md:flex" aria-label="Main navigation">
        <NuxtLink to="/" class="nav-link">Home</NuxtLink>
        <NuxtLink to="/products" class="nav-link" :class="{ 'text-[#103e2e]': route.path.startsWith('/products') }">Shop</NuxtLink>
        <NuxtLink to="/about" class="nav-link">About</NuxtLink>
      </nav>
      <div class="flex shrink-0 items-center gap-0 sm:gap-2">
        <button type="button" class="relative rounded-full p-2 text-[#103e2e] hover:bg-[#e9efe6] sm:p-2.5" aria-label="Search products" :aria-expanded="searchOpen" @click="openSearch">
          <ShopIcon name="search" :size="20" />
        </button>
        <button type="button" class="relative rounded-full p-2 text-[#103e2e] hover:bg-[#e9efe6] sm:p-2.5" aria-label="Open favorites" :aria-expanded="favoritesOpen" @click="favoritesOpen = true">
          <ShopIcon name="heart" :size="20" />
          <span v-if="favorites.length" class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#168c51] px-0.5 text-[10px] font-bold text-white">{{ favorites.length }}</span>
        </button>
        <button type="button" class="relative rounded-full p-2 text-[#103e2e] hover:bg-[#e9efe6] sm:p-2.5" aria-label="Open cart" :aria-expanded="cartOpen" @click="cartOpen = true">
          <ShopIcon name="bag" :size="20" />
          <span v-if="cartCount" class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#168c51] px-0.5 text-[10px] font-bold text-white">{{ cartCount }}</span>
        </button>
        <button type="button" class="rounded-full p-2 text-[#103e2e] hover:bg-[#e9efe6] sm:ml-1 sm:p-2.5 md:hidden" :aria-label="mobileOpen ? 'Close menu' : 'Open menu'" :aria-expanded="mobileOpen" @click="mobileOpen = !mobileOpen">
          <ShopIcon :name="mobileOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>
    </div>
    <div v-if="searchOpen" class="border-t border-[#e2e9e0] bg-[#f8f7f2]">
      <form class="container-shell flex items-center gap-3 py-4" role="search" @submit.prevent="submitSearch">
        <ShopIcon name="search" />
        <input ref="searchInput" v-model="searchTerm" class="field flex-1" type="search" placeholder="Search the collection" aria-label="Search the collection">
        <button class="btn-primary" type="submit">Search</button>
        <button type="button" class="rounded-full p-2" aria-label="Close search" @click="searchOpen = false"><ShopIcon name="close" /></button>
      </form>
    </div>
    <nav v-if="mobileOpen" class="border-t border-[#e2e9e0] bg-[#f8f7f2] px-5 py-5 md:hidden" aria-label="Mobile navigation">
      <div class="container-shell flex flex-col gap-5">
        <NuxtLink to="/" class="nav-link" @click="mobileOpen = false">Home</NuxtLink>
        <NuxtLink to="/products" class="nav-link" @click="mobileOpen = false">Shop</NuxtLink>
        <NuxtLink to="/about" class="nav-link" @click="mobileOpen = false">About</NuxtLink>
      </div>
    </nav>
    <ShopDrawer mode="cart" :open="cartOpen" @close="cartOpen = false" />
    <ShopDrawer mode="favorites" :open="favoritesOpen" @close="favoritesOpen = false" />
  </header>
</template>

<script setup>
const route = useRoute()
const { cartCount, cartOpen, favorites, favoritesOpen, hydrateShop } = useShop()
const mobileOpen = ref(false)
const searchOpen = ref(false)
const searchTerm = ref('')
const searchInput = ref(null)
onMounted(hydrateShop)
watch(() => route.fullPath, () => {
  mobileOpen.value = false
  searchOpen.value = false
  cartOpen.value = false
  favoritesOpen.value = false
})
const openSearch = async () => {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    await nextTick()
    searchInput.value?.focus()
  }
}
const submitSearch = () => {
  const q = searchTerm.value.trim()
  navigateTo({ path: '/products', query: q ? { q } : {} })
  searchOpen.value = false
}
</script>
