export const useShop = () => {
  const cart = useState('verde-cart', () => [])
  const favorites = useState('verde-favorites', () => [])
  const cartOpen = useState('verde-cart-open', () => false)
  const favoritesOpen = useState('verde-favorites-open', () => false)
  const initialized = useState('verde-shop-initialized', () => false)

  const hydrateShop = () => {
    if (!import.meta.client || initialized.value) return
    try {
      const savedCart = JSON.parse(localStorage.getItem('verde-cart-v1') || '[]')
      const savedFavorites = JSON.parse(localStorage.getItem('verde-favorites-v1') || '[]')
      if (Array.isArray(savedCart)) cart.value = savedCart.filter(item => item && Number.isFinite(Number(item.id)) && Number(item.quantity) > 0)
      if (Array.isArray(savedFavorites)) favorites.value = savedFavorites.filter(item => item && Number.isFinite(Number(item.id)))
    } catch {
      cart.value = []
      favorites.value = []
    }
    initialized.value = true
  }

  const persist = () => {
    if (!import.meta.client) return
    localStorage.setItem('verde-cart-v1', JSON.stringify(cart.value))
    localStorage.setItem('verde-favorites-v1', JSON.stringify(favorites.value))
  }

  const snapshot = product => ({
    id: Number(product.id),
    title: product.title,
    price: Number(product.price),
    image: product.image,
    category: product.category
  })

  const addToCart = (product, quantity = 1) => {
    if (!product) return
    const amount = Math.max(1, Math.min(99, Number(quantity) || 1))
    const existing = cart.value.find(item => item.id === Number(product.id))
    if (existing) existing.quantity = Math.min(99, existing.quantity + amount)
    else cart.value.push({ ...snapshot(product), quantity: amount })
    persist()
    cartOpen.value = true
  }
  const setQuantity = (id, quantity) => {
    const item = cart.value.find(entry => entry.id === Number(id))
    if (!item) return
    item.quantity = Math.max(1, Math.min(99, Number(quantity) || 1))
    persist()
  }
  const removeFromCart = id => { cart.value = cart.value.filter(item => item.id !== Number(id)); persist() }
  const clearCart = () => { cart.value = []; persist() }
  const isFavorite = id => favorites.value.some(item => item.id === Number(id))
  const toggleFavorite = product => {
    if (!product) return
    if (isFavorite(product.id)) favorites.value = favorites.value.filter(item => item.id !== Number(product.id))
    else favorites.value.push(snapshot(product))
    persist()
  }
  const cartCount = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
  const cartTotal = computed(() => cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const money = value => '$' + Number(value || 0).toFixed(2)
  return { cart, favorites, cartOpen, favoritesOpen, cartCount, cartTotal, hydrateShop, addToCart, setQuantity, removeFromCart, clearCart, isFavorite, toggleFavorite, money }
}
