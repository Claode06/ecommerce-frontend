<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">Pesanan Saya</h1>
    <div v-if="loading" class="text-center py-12 text-gray-500">Memuat pesanan...</div>
    <div v-else-if="!orders.length" class="text-center py-12">
      <p class="text-gray-500">Belum ada pesanan</p>
    </div>
    <div v-else class="space-y-4">
      <NuxtLink v-for="order in orders" :key="order.id" :to="`/orders/${order.id}`"
                class="block border rounded-lg p-4 hover:shadow transition">
        <div class="flex justify-between items-start">
          <div>
            <p class="font-semibold text-sm">{{ order.order_number }}</p>
            <p class="text-xs text-gray-500">{{ new Date(order.created_at).toLocaleDateString('id-ID') }}</p>
            <p class="text-xs mt-1" :class="statusColor(order.status)">{{ order.status_label }}</p>
          </div>
          <div class="text-right">
            <p class="font-bold">Rp {{ formatPrice(order.total) }}</p>
            <p class="text-xs text-gray-500">{{ order.items?.length }} item</p>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const api = useApi()
definePageMeta({ middleware: 'auth' })

const orders = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await api.get('/orders')
    orders.value = res.data
  } catch { orders.value = [] } finally { loading.value = false }
})

function formatPrice(p) { return new Intl.NumberFormat('id-ID').format(p) }
function statusColor(s) {
  return ['text-yellow-600', 'text-blue-600', 'text-sky-600', 'text-purple-600', 'text-green-600', 'text-red-600'][s - 1] || ''
}
</script>
