<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[100]">
      <button type="button" class="absolute inset-0 h-full w-full bg-[#10251f]/50" :aria-label="'Close ' + mode" @click="$emit('close')" />
      <aside class="absolute inset-0 flex flex-col overflow-y-auto bg-white" role="dialog" aria-modal="true" :aria-label="mode === 'cart' ? 'Shopping cart' : 'Favorites'">
        <div class="shrink-0 border-b border-[#e5e7eb] bg-white">
          <div class="container-shell flex h-[72px] items-center justify-between gap-4">
            <BrandLogo />
            <nav class="hidden items-center gap-8 text-sm font-bold md:flex" aria-label="Drawer navigation">
              <NuxtLink to="/" class="hover:text-[#047857]" @click="$emit('close')">Home</NuxtLink>
              <NuxtLink to="/products" class="hover:text-[#047857]" @click="$emit('close')">Shop</NuxtLink>
              <NuxtLink to="/about" class="hover:text-[#047857]" @click="$emit('close')">About</NuxtLink>
            </nav>
            <button type="button" class="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e7eb] text-[#064e3b] hover:bg-[#e8f3eb]" :aria-label="'Close ' + mode" @click="$emit('close')"><ShopIcon name="close" /></button>
          </div>
        </div>

        <div class="container-shell flex-1 py-9 md:py-12">
          <div class="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p class="eyebrow">{{ mode === 'cart' ? 'Your selection' : 'Saved for later' }}</p>
              <h2 class="section-title mt-2">{{ mode === 'cart' ? 'Your bag' : 'Favorites' }} <span class="ml-1 text-lg font-semibold text-[#64748b]">({{ mode === 'cart' ? cartCount : favorites.length }} {{ (mode === 'cart' ? cartCount : favorites.length) === 1 ? 'item' : 'items' }})</span></h2>
            </div>
            <NuxtLink to="/products" class="text-sm font-bold text-[#047857] hover:underline" @click="$emit('close')">Continue shopping <span aria-hidden="true">→</span></NuxtLink>
          </div>

          <div v-if="mode === 'cart' && !cart.length || mode === 'favorites' && !favorites.length" class="flex min-h-[360px] flex-col items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#f8faf8] px-8 text-center">
            <div class="mb-4 rounded-xl bg-[#dcfce7] p-5 text-[#064e3b]"><ShopIcon :name="mode === 'cart' ? 'bag' : 'heart'" :size="30" /></div>
            <h3 class="text-2xl font-extrabold">{{ mode === 'cart' ? 'Your bag is empty' : 'No favorites yet' }}</h3>
            <p class="mt-2 text-sm leading-6 text-[#64748b]">Explore the collection and find something you love.</p>
            <NuxtLink to="/products" class="btn-primary mt-6" @click="$emit('close')">Explore collection <ShopIcon name="arrow" :size="17" /></NuxtLink>
          </div>
          <div v-else class="grid items-start gap-7" :class="mode === 'cart' ? 'lg:grid-cols-[minmax(0,1.65fr)_minmax(290px,.8fr)]' : ''">
            <div :class="mode === 'cart' ? 'rounded-xl border border-[#e5e7eb] px-4 sm:px-6' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4'">
              <div v-for="item in mode === 'cart' ? cart : favorites" :key="item.id" :class="mode === 'cart' ? 'flex gap-4 border-b border-[#e5e7eb] py-5 last:border-0 sm:gap-6' : 'surface-card flex min-w-0 flex-col overflow-hidden'">
                <NuxtLink :to="'/products/' + item.id" class="flex shrink-0 items-center justify-center bg-[#f5f6f5] p-3" :class="mode === 'cart' ? 'h-24 w-24 rounded-lg sm:h-28 sm:w-28' : 'h-52 w-full'" @click="$emit('close')">
                  <img :src="item.image" :alt="item.title" class="max-h-full max-w-full object-contain" loading="lazy">
                </NuxtLink>
                <div class="min-w-0 flex-1" :class="mode === 'cart' ? 'py-1' : 'flex flex-col p-4'">
                  <p class="text-[10px] font-bold uppercase tracking-[.1em] text-[#047857]">{{ item.category }}</p>
                  <NuxtLink :to="'/products/' + item.id" class="mt-1.5 block text-sm font-extrabold leading-5 hover:text-[#047857]" @click="$emit('close')">{{ item.title }}</NuxtLink>
                  <p class="mt-2 text-base font-extrabold text-[#10251f]">{{ money(item.price) }} <span v-if="mode === 'cart'" class="text-xs font-normal text-[#64748b]">each</span></p>
                  <div v-if="mode === 'cart'" class="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center rounded-md border border-[#e5e7eb] bg-white">
                      <button type="button" class="p-2 text-[#064e3b]" :aria-label="'Decrease quantity of ' + item.title" @click="setQuantity(item.id, item.quantity - 1)"><ShopIcon name="minus" :size="15" /></button>
                      <span class="min-w-7 text-center text-xs font-bold">{{ item.quantity }}</span>
                      <button type="button" class="p-2 text-[#064e3b]" :aria-label="'Increase quantity of ' + item.title" @click="setQuantity(item.id, item.quantity + 1)"><ShopIcon name="plus" :size="15" /></button>
                    </div>
                    <button type="button" class="rounded-md p-2 text-[#64748b] hover:bg-red-50 hover:text-red-700" :aria-label="'Remove ' + item.title" @click="removeFromCart(item.id)"><ShopIcon name="trash" :size="18" /></button>
                  </div>
                  <div v-else class="mt-auto flex items-center gap-2 pt-5">
                    <button type="button" class="btn-primary min-w-0 flex-1 !px-2 !py-2 !text-xs" @click="addToCart(item); $emit('close')">Add to bag</button>
                    <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5e7eb] text-[#047857] hover:bg-[#e8f3eb]" :aria-label="'Remove ' + item.title + ' from favorites'" @click="toggleFavorite(item)"><ShopIcon name="heart" :size="17" fill="currentColor" /></button>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="mode === 'cart' && cart.length" class="rounded-xl border border-[#e5e7eb] bg-[#f8faf8] p-6">
              <h3 class="text-lg font-extrabold">Bag summary</h3>
              <div class="mt-6 flex justify-between text-sm text-[#64748b]"><span>Items</span><span>{{ cartCount }}</span></div>
              <div class="mt-3 flex justify-between text-sm text-[#64748b]"><span>Subtotal</span><span>{{ money(cartTotal) }}</span></div>
              <div class="mt-5 flex justify-between border-t border-[#e5e7eb] pt-5 text-lg font-extrabold text-[#064e3b]"><span>Total</span><span>{{ money(cartTotal) }}</span></div>
              <p class="mt-4 text-xs leading-5 text-[#64748b]">Demo bag only. Checkout and payments are unavailable.</p>
              <div class="mt-5 flex flex-col gap-2">
                <NuxtLink to="/products" class="btn-primary w-full" @click="$emit('close')">Continue shopping</NuxtLink>
                <button type="button" class="btn-outline w-full" @click="clearCart">Clear bag</button>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<script setup>
const props = defineProps({ mode: { type: String, required: true }, open: { type: Boolean, default: false } })
const emit = defineEmits(['close'])
const { cart, favorites, cartCount, cartTotal, money, setQuantity, removeFromCart, clearCart, toggleFavorite, addToCart } = useShop()
const onKeydown = event => { if (event.key === 'Escape' && props.open) emit('close') }
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>
