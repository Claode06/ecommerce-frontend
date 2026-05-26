<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-6">Poin Reward</h1>

    <div class="border rounded-lg p-6 mb-6 text-center">
      <p class="text-gray-500 text-sm">Saldo Poin</p>
      <p class="text-4xl font-bold">{{ balance }}</p>
    </div>

    <div v-if="loading" class="text-center py-6 text-gray-500">Memuat...</div>
    <div v-else-if="!transactions.length" class="text-center py-6 text-gray-500">
      Belum ada transaksi poin.
    </div>
    <div v-else class="space-y-3">
      <div v-for="t in transactions" :key="t.id" class="border rounded-lg p-4 flex justify-between">
        <div>
          <p class="text-sm font-medium">{{ t.type_label }}</p>
          <p class="text-xs text-gray-500">{{ t.description }}</p>
          <p class="text-xs text-gray-400">{{ new Date(t.created_at).toLocaleDateString('id-ID') }}</p>
        </div>
        <div class="text-right">
          <p class="font-bold" :class="t.type === 1 ? 'text-green-600' : 'text-red-600'">
            {{ t.type === 1 ? '+' : '-' }}{{ t.amount }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const api = useApi()
definePageMeta({ middleware: 'auth' })

const balance = ref(0)
const transactions = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await api.get('/points')
    balance.value = res.balance
    transactions.value = res.data
  } catch { } finally { loading.value = false }
})
</script>
