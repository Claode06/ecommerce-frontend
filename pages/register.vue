<template>
  <div class="max-w-md mx-auto py-12">
    <h1 class="text-2xl font-bold text-center mb-6">Daftar Akun</h1>
    <form @submit.prevent="submit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Nama</label>
        <input v-model="name" type="text" class="w-full border rounded px-3 py-2" required>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Email</label>
        <input v-model="email" type="email" class="w-full border rounded px-3 py-2" required>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Telepon</label>
        <input v-model="phone" type="tel" class="w-full border rounded px-3 py-2" required>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Password</label>
        <input v-model="password" type="password" class="w-full border rounded px-3 py-2" required minlength="8">
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Konfirmasi Password</label>
        <input v-model="passwordConfirmation" type="password" class="w-full border rounded px-3 py-2" required>
      </div>
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <button type="submit" class="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-800" :disabled="loading">
        {{ loading ? 'Memproses...' : 'Daftar' }}
      </button>
      <p class="text-sm text-center text-gray-600">
        Sudah punya akun? <NuxtLink to="/login" class="text-blue-600 hover:underline">Login</NuxtLink>
      </p>
    </form>
  </div>
</template>

<script setup>
const { register } = useAuth()
const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  if (password.value !== passwordConfirmation.value) {
    error.value = 'Password tidak cocok.'
    return
  }
  loading.value = true
  try {
    await register(name.value, email.value, phone.value, password.value, passwordConfirmation.value)
    navigateTo('/')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>


