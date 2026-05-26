<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 mb-6">Keranjang Belanja</h1>

    <div v-if="loading" class="text-center py-16">
      <div class="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p class="text-gray-500 mt-3">Memuat keranjang...</p>
    </div>

    <div v-else-if="!items.length" class="text-center py-16">
      <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
      </svg>
      <p class="text-gray-500 font-medium mb-4">Keranjang belanja kosong</p>
      <NuxtLink to="/products" class="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-sky-600 to-teal-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-sky-100 transition-all">
        Belanja Sekarang
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Cart Items -->
      <div class="lg:col-span-2 space-y-4">
        <div v-for="item in items" :key="item.id"
             class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 hover:shadow-md transition-shadow">
          <NuxtLink :to="`/products/${item.product?.slug}`" class="w-20 h-20 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0">
            <img :src="item.product?.thumbnail" class="w-full h-full object-cover">
          </NuxtLink>
          <div class="flex-1 min-w-0">
            <NuxtLink :to="`/products/${item.product?.slug}`" class="font-semibold text-sm text-gray-900 hover:text-sky-600 transition-colors truncate block">
              {{ item.product?.name }}
            </NuxtLink>
            <p class="text-xs text-gray-500">{{ item.variant?.label }}</p>
            <div class="flex items-center gap-2 mt-2">
              <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button @click="updateQty(item, item.quantity - 1)" :disabled="item.quantity <= 1"
                        class="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-slate-50 text-sm disabled:opacity-30">−</button>
                <span class="w-10 h-8 flex items-center justify-center text-sm font-medium border-x border-gray-200 bg-white">{{ item.quantity }}</span>
                <button @click="updateQty(item, item.quantity + 1)"
                        class="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-slate-50 text-sm">+</button>
              </div>
              <button @click="removeItem(item)" class="text-xs text-rose-600 hover:text-rose-700 font-medium ml-2">Hapus</button>
            </div>
          </div>
          <div class="text-right flex-shrink-0">
            <p class="font-semibold text-sm">Rp {{ formatPrice(totalPrice(item)) }}</p>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
          <h3 class="font-semibold text-gray-900 mb-4">Ringkasan Belanja</h3>
          <div class="flex justify-between items-center py-2 border-b border-gray-100">
            <span class="text-sm text-gray-600">Total Item</span>
            <span class="text-sm font-medium">{{ items.length }} item</span>
          </div>
          <div class="flex justify-between items-center py-2 border-b border-gray-100">
            <span class="text-sm text-gray-600">Total Harga</span>
            <span class="font-bold text-lg">Rp {{ formatPrice(cartTotal) }}</span>
          </div>
          <NuxtLink to="/checkout"
             class="mt-4 w-full py-2.5 bg-gradient-to-r from-sky-600 to-teal-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-sky-100 transition-all block text-center">
            Lanjut ke Checkout
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const api = useApi()
definePageMeta({ middleware: 'auth' })

const items = ref([])
const cartTotal = ref(0)
const loading = ref(true)

onMounted(loadCart)

async function loadCart() {
  loading.value = true
  try {
    const res = await api.get('/cart')
    items.value = res.data
    cartTotal.value = res.total
  } catch { items.value = [] } finally { loading.value = false }
}

function formatPrice(p) { return p ? new Intl.NumberFormat('id-ID').format(p) : '0' }
function totalPrice(item) {
  const price = item.variant?.override_price || item.variant?.price || 0
  return price * item.quantity
}

async function updateQty(item, qty) {
  if (qty < 1) return
  item.quantity = qty
  await api.put(`/cart/${item.id}`, { quantity: qty })
  await loadCart()
}

async function removeItem(item) {
  await api.del(`/cart/${item.id}`)
  await loadCart()
}
</script>
