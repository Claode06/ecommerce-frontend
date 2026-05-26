<template>
  <div class="min-h-screen flex flex-col bg-slate-50">
    <!-- Navbar -->
    <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/60 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2.5">
            <div class="w-8 h-8 bg-gradient-to-br from-sky-600 to-teal-600 rounded-lg flex items-center justify-center shadow-md shadow-sky-100">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
            </div>
            <span class="text-xl font-bold bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent">C-Commerce</span>
          </NuxtLink>

          <!-- Desktop Nav -->
          <nav class="hidden md:flex items-center gap-1">
            <NuxtLink to="/products" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">Produk</NuxtLink>
            <NuxtLink to="/cart" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors relative">
              Keranjang
              <span v-if="cartCount" class="absolute -top-0.5 -right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm shadow-rose-200">{{ cartCount }}</span>
            </NuxtLink>
            <template v-if="authStore.token">
              <NuxtLink to="/orders" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">Pesanan</NuxtLink>
              <NuxtLink to="/profile" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">Profil</NuxtLink>
              <button @click="logout" class="ml-2 px-4 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">Logout</button>
            </template>
            <template v-else>
              <NuxtLink to="/login" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">Login</NuxtLink>
              <NuxtLink to="/register" class="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-600 to-teal-600 rounded-lg hover:shadow-lg hover:shadow-sky-100 transition-all">Daftar</NuxtLink>
            </template>
          </nav>

          <!-- Mobile hamburger -->
          <button @click="mobileOpen = !mobileOpen" class="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <div v-show="mobileOpen" class="md:hidden border-t border-gray-100 bg-white shadow-lg">
        <div class="px-4 py-3 space-y-1">
          <NuxtLink to="/products" @@click="mobileOpen = false" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors">Produk</NuxtLink>
          <NuxtLink to="/cart" @click="mobileOpen = false" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors">
            Keranjang <span v-if="cartCount" class="ml-1 text-xs text-rose-600 font-semibold">({{ cartCount }})</span>
          </NuxtLink>
          <template v-if="authStore.token">
            <NuxtLink to="/orders" @click="mobileOpen = false" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors">Pesanan</NuxtLink>
            <NuxtLink to="/profile" @click="mobileOpen = false" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors">Profil</NuxtLink>
            <button @click="logout(); mobileOpen = false" class="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors">Logout</button>
          </template>
          <template v-else>
            <NuxtLink to="/login" @click="mobileOpen = false" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors">Login</NuxtLink>
            <NuxtLink to="/register" @click="mobileOpen = false" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-center text-white bg-gradient-to-r from-sky-600 to-teal-600 rounded-lg mt-1">Daftar</NuxtLink>
          </template>
        </div>
      </div>
    </header>

    <!-- Page Content -->
    <main class="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="col-span-1 sm:col-span-2 lg:col-span-1">
            <div class="flex items-center gap-2 mb-3">
              <div class="w-7 h-7 bg-gradient-to-br from-sky-600 to-teal-600 rounded flex items-center justify-center">
                <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
              </div>
              <span class="text-lg font-bold bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent">C-Commerce</span>
            </div>
            <p class="text-sm text-gray-500 leading-relaxed">Platform e-commerce parfum premium dengan koleksi terkurasi dari brand ternama dunia.</p>
          </div>
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-800 mb-3">Belanja</h4>
            <ul class="space-y-2">
              <li><NuxtLink to="/products" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Semua Produk</NuxtLink></li>
              <li><NuxtLink to="/products?gender=1" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Wanita</NuxtLink></li>
              <li><NuxtLink to="/products?gender=2" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Pria</NuxtLink></li>
              <li><NuxtLink to="/products?gender=3" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Unisex</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-800 mb-3">Akun</h4>
            <ul class="space-y-2">
              <li><NuxtLink to="/profile" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Profil Saya</NuxtLink></li>
              <li><NuxtLink to="/orders" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Pesanan</NuxtLink></li>
              <li><NuxtLink to="/cart" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Keranjang</NuxtLink></li>
              <li><NuxtLink to="/points" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Poin Reward</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-800 mb-3">Dukungan</h4>
            <ul class="space-y-2">
              <li><a href="#" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Bantuan</a></li>
              <li><a href="#" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Syarat & Ketentuan</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-100 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-xs text-gray-400">&copy; 2026 C-Commerce. All rights reserved.</p>
          <div class="flex gap-4">
            <a href="#" class="w-8 h-8 bg-gray-100 hover:bg-sky-100 rounded-full flex items-center justify-center transition-colors">
              <svg class="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </a>
            <a href="#" class="w-8 h-8 bg-gray-100 hover:bg-sky-100 rounded-full flex items-center justify-center transition-colors">
              <svg class="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.087-.791-.167-2.005.035-2.868.182-.78 1.172-4.971 1.172-4.971s-.299-.599-.299-1.484c0-1.391.806-2.429 1.81-2.429.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.329-.236.996.499 1.807 1.481 1.807 1.777 0 3.143-1.874 3.143-4.579 0-2.394-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.78.744 2.282a.3.3 0 01.069.288c-.076.316-.245.996-.279 1.135-.044.183-.145.222-.334.134-1.249-.582-2.03-2.408-2.03-3.874 0-3.154 2.292-6.052 6.609-6.052 3.469 0 6.165 2.473 6.165 5.778 0 3.447-2.173 6.222-5.19 6.222-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.447 2.96.447 5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
const { logout: doLogout } = useAuth()
const mobileOpen = ref(false)
const cartCount = ref(0)

function logout() {
  doLogout()
  navigateTo('/')
}

onMounted(async () => {
  if (authStore.token) {
    try {
      const api = useApi()
      const res = await api.get('/cart')
      cartCount.value = (res.data || []).length
    } catch { }
  }
})
</script>
