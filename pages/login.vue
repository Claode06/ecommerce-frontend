<template>
  <div class="max-w-md mx-auto py-12">
    <h1 class="text-2xl font-bold text-center mb-6">Login</h1>
    <form @submit.prevent="submit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Email</label>
        <input v-model="email" type="email" class="w-full border rounded px-3 py-2" required>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Password</label>
        <input v-model="password" type="password" class="w-full border rounded px-3 py-2" required>
      </div>
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <button type="submit" class="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-800" :disabled="loading">
        {{ loading ? 'Memproses...' : 'Login' }}
      </button>
      <p class="text-sm text-center text-gray-600">
        Belum punya akun? <NuxtLink to="/register" class="text-blue-600 hover:underline">Daftar</NuxtLink>
      </p>
    </form>
  </div>
</template>

<script setup>
const { login } = useAuth()
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await login(email.value, password.value)
    navigateTo('/')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>


