<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-6">Profil Saya</h1>

    <div class="border rounded-lg p-6 mb-6">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-1">Nama</label>
          <input v-model="form.name" class="w-full border rounded px-3 py-2">
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <input v-model="form.email" type="email" class="w-full border rounded px-3 py-2">
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Telepon</label>
          <input v-model="form.phone" class="w-full border rounded px-3 py-2">
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Saldo Poin</label>
          <input :value="profile?.balance" disabled class="w-full border rounded px-3 py-2 bg-slate-50">
        </div>
      </div>
      <p v-if="error" class="text-red-600 text-sm mt-3">{{ error }}</p>
      <p v-if="success" class="text-green-600 text-sm mt-3">{{ success }}</p>
      <button @click="updateProfile" class="bg-gray-900 text-white px-6 py-2 rounded text-sm hover:bg-gray-800 mt-4">
        Simpan
      </button>
    </div>

    <div class="flex gap-4">
      <NuxtLink to="/orders" class="flex-1 text-center border rounded-lg p-4 hover:shadow transition">
        <p class="font-semibold">Pesanan Saya</p>
      </NuxtLink>
      <NuxtLink to="/points" class="flex-1 text-center border rounded-lg p-4 hover:shadow transition">
        <p class="font-semibold">Poin Reward</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const api = useApi()
const { fetchProfile } = useAuth()
definePageMeta({ middleware: 'auth' })

const profile = ref(null)
const error = ref('')
const success = ref('')

const form = reactive({ name: '', email: '', phone: '' })

onMounted(async () => {
  const p = await fetchProfile()
  profile.value = p
  form.name = p.name
  form.email = p.email
  form.phone = p.phone
})

async function updateProfile() {
  error.value = ''
  success.value = ''
  try {
    await api.put('/profile', { name: form.name, email: form.email, phone: form.phone })
    profile.value = await fetchProfile()
    success.value = 'Profil berhasil diperbarui.'
  } catch (e) {
    error.value = e.message
  }
}
</script>


