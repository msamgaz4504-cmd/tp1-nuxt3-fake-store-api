<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[100]">
      <button type="button" class="absolute inset-0 h-full w-full bg-[#102b20]/50" :aria-label="'Close ' + mode" @click="$emit('close')" />
      <aside class="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-[#f8f7f2] shadow-2xl" role="dialog" aria-modal="true" :aria-label="mode === 'cart' ? 'Shopping cart' : 'Favorites'">
        <div class="flex items-center justify-between border-b border-[#dbe4da] px-6 py-6">
          <div>
            <p class="eyebrow">{{ mode === 'cart' ? 'Your selection' : 'Saved for later' }}</p>
            <h2 class="serif mt-1 text-4xl font-semibold">{{ mode === 'cart' ? 'Your bag' : 'Favorites' }}</h2>
          </div>
          <button type="button" class="rounded-full border border-[#dbe4da] p-2.5 hover:bg-[#e9efe6]" :aria-label="'Close ' + mode" @click="$emit('close')"><ShopIcon name="close" /></button>
        </div>
        <div v-if="mode === 'cart' && !cart.length || mode === 'favorites' && !favorites.length" class="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <div class="mb-5 rounded-full bg-[#e9efe6] p-5 text-[#103e2e]"><ShopIcon :name="mode === 'cart' ? 'bag' : 'heart'" :size="30" /></div>
          <h3 class="serif text-3xl font-semibold">{{ mode === 'cart' ? 'Your bag is empty' : 'No favorites yet' }}</h3>
          <p class="mt-3 text-sm leading-6 text-[#6b786f]">Explore the collection and find something you love.</p>
          <NuxtLink to="/products" class="btn-primary mt-7" @click="$emit('close')">Explore collection <ShopIcon name="arrow" :size="17" /></NuxtLink>
        </div>
        <div v-else class="flex-1 overflow-y-auto px-6 py-3">
          <div v-for="item in mode === 'cart' ? cart : favorites" :key="item.id" class="flex gap-4 border-b border-[#dbe4da] py-5">
            <NuxtLink :to="'/products/' + item.id" class="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-white p-3" @click="$emit('close')">
              <img :src="item.image" :alt="item.title" class="max-h-full max-w-full object-contain" loading="lazy">
            </NuxtLink>
            <div class="min-w-0 flex-1">
              <p class="eyebrow !text-[10px]">{{ item.category }}</p>
              <NuxtLink :to="'/products/' + item.id" class="mt-1 block text-sm font-semibold leading-5 hover:underline" @click="$emit('close')">{{ item.title }}</NuxtLink>
              <p class="mt-2 text-sm font-bold">{{ money(item.price) }} <span v-if="mode === 'cart'" class="font-normal text-[#6b786f]">each</span></p>
              <div v-if="mode === 'cart'" class="mt-3 flex items-center justify-between">
                <div class="flex items-center rounded-full border border-[#cbd9cd] bg-white">
                  <button type="button" class="p-2" :aria-label="'Decrease quantity of ' + item.title" @click="setQuantity(item.id, item.quantity - 1)"><ShopIcon name="minus" :size="15" /></button>
                  <span class="min-w-7 text-center text-xs font-bold">{{ item.quantity }}</span>
                  <button type="button" class="p-2" :aria-label="'Increase quantity of ' + item.title" @click="setQuantity(item.id, item.quantity + 1)"><ShopIcon name="plus" :size="15" /></button>
                </div>
                <button type="button" class="text-[#6b786f] hover:text-red-700" :aria-label="'Remove ' + item.title" @click="removeFromCart(item.id)"><ShopIcon name="trash" :size="18" /></button>
              </div>
              <div v-else class="mt-3 flex gap-2">
                <button type="button" class="text-xs font-bold text-[#168c51] hover:underline" @click="addToCart(item); $emit('close')">Add to bag</button>
                <button type="button" class="text-xs text-[#6b786f] hover:underline" @click="toggleFavorite(item)">Remove</button>
              </div>
            </div>
          </div>
        </div>
        <div v-if="mode === 'cart' && cart.length" class="border-t border-[#dbe4da] bg-white px-6 py-5">
          <div class="flex justify-between text-sm text-[#6b786f]"><span>Items</span><span>{{ cartCount }}</span></div>
          <div class="mt-2 flex justify-between text-lg font-bold"><span>Subtotal</span><span>{{ money(cartTotal) }}</span></div>
          <div class="mt-3 flex justify-between border-t border-[#dbe4da] pt-3 text-lg font-bold"><span>Total</span><span>{{ money(cartTotal) }}</span></div>
          <p class="mt-3 text-xs leading-5 text-[#6b786f]">Demo bag only. Checkout and payments are unavailable.</p>
          <div class="mt-5 flex gap-3">
            <NuxtLink to="/products" class="btn-primary flex-1" @click="$emit('close')">Continue shopping</NuxtLink>
            <button type="button" class="btn-outline" @click="clearCart">Clear bag</button>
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
