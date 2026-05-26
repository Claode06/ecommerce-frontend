<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Katalog Produk</h1>
      <div class="flex items-center gap-2">
        <select v-model="filters.sort" @change="loadProducts"
                class="border border-gray-200 rounded-xl px-4 py-2 text-sm bg-white focus:ring-2 focus:ring-sky-400 outline-none">
          <option value="newest">Terbaru</option>
          <option value="price_asc">Harga Terendah</option>
          <option value="price_desc">Harga Tertinggi</option>
        </select>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
      <div class="flex flex-wrap gap-3">
        <div class="relative flex-1 min-w-[200px]">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input v-model="filters.search" placeholder="Cari produk..."
                 class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-sky-400 outline-none"
                 @input="debounceSearch">
        </div>
        <select v-model="filters.category_id" @change="loadProducts"
                class="border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-sky-400 outline-none">
          <option value="">Semua Kategori</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
        </select>
        <select v-model="filters.gender" @change="loadProducts"
                class="border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-sky-400 outline-none">
          <option value="">Semua Gender</option>
          <option value="1">Wanita</option>
          <option value="2">Pria</option>
          <option value="3">Unisex</option>
        </select>
        <button v-if="hasActiveFilters" @click="resetFilters"
                class="px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition-colors">
          Reset Filter
        </button>
      </div>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="n in 8" :key="n" class="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
        <div class="aspect-[4/3] bg-gray-100"></div>
        <div class="p-4 space-y-2">
          <div class="h-3 bg-gray-100 rounded w-1/3"></div>
          <div class="h-4 bg-gray-100 rounded w-3/4"></div>
          <div class="h-4 bg-gray-100 rounded w-1/4"></div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="products.length === 0" class="text-center py-16">
      <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
      </svg>
      <p class="text-gray-500 font-medium">Tidak ada produk ditemukan</p>
      <p class="text-gray-400 text-sm mt-1">Coba ubah filter pencarian Anda</p>
    </div>

    <!-- Product Grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="product in products" :key="product.id"
           class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <NuxtLink :to="`/products/${product.slug}`" class="block">
          <div class="aspect-[4/3] bg-slate-50 overflow-hidden">
            <img :src="product.thumbnail" :alt="product.name" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500">
          </div>
          <div class="p-4">
            <p class="text-xs text-sky-600 font-medium mb-1">{{ product.brand?.name }}</p>
            <h3 class="font-semibold text-sm text-gray-900 mb-1 truncate">{{ product.name }}</h3>
            <p class="text-base font-bold text-gray-900">Rp {{ formatPrice(product.min_price) }}</p>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="meta && meta.last_page > 1" class="flex justify-center gap-2 mt-8">
      <button v-for="p in meta.last_page" :key="p" @click="goToPage(p)"
              class="w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-all"
              :class="p === meta.current_page ? 'bg-sky-600 text-white shadow-md shadow-sky-100' : 'border border-gray-200 text-gray-600 hover:border-sky-300 hover:text-sky-600'">
        {{ p }}
      </button>
    </div>
  </div>
</template>

<script setup>
const api = useApi()
const products = ref([])
const categories = ref([])
const meta = ref(null)
const loading = ref(true)
let searchTimeout = null

const filters = reactive({ search: '', category_id: '', gender: '', sort: 'newest' })

const hasActiveFilters = computed(() => filters.search || filters.category_id || filters.gender)

useAsyncData('categories-list', () => api.get('/categories').then(r => r.data)).then(({ data }) => { categories.value = data.value })
loadProducts()

function formatPrice(price) { return new Intl.NumberFormat('id-ID').format(price) }

function buildQuery() {
  const q = new URLSearchParams()
  if (filters.search) q.set('search', filters.search)
  if (filters.category_id) q.set('category_id', filters.category_id)
  if (filters.gender) q.set('gender', filters.gender)
  if (filters.sort) q.set('sort', filters.sort)
  return q.toString()
}

async function loadProducts(page = 1) {
  loading.value = true
  try {
    const res = await api.get(`/products?${buildQuery()}&page=${page}&per_page=12`)
    products.value = res.data
    meta.value = res.meta
  } catch { products.value = [] } finally { loading.value = false }
}

function resetFilters() {
  filters.search = ''
  filters.category_id = ''
  filters.gender = ''
  filters.sort = 'newest'
  loadProducts()
}

function goToPage(p) { loadProducts(p) }
function debounceSearch() {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => loadProducts(), 500)
}
</script>
