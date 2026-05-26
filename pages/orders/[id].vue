<template>
  <div v-if="order" class="max-w-3xl mx-auto">
    <NuxtLink to="/orders" class="text-blue-600 text-sm hover:underline mb-4 inline-block">&larr; Kembali</NuxtLink>
    <h1 class="text-2xl font-bold mb-2">Pesanan #{{ order.order_number }}</h1>
    <p class="text-sm mb-6" :class="statusColor(order.status)">{{ order.status_label }}</p>

    <div class="border rounded-lg p-4 mb-4">
      <h3 class="font-semibold mb-3">Item Pesanan</h3>
      <div v-for="item in order.items" :key="item.id" class="flex justify-between text-sm border-b py-2 last:border-0">
        <span>{{ item.product_name }} - {{ item.variant_label }} x{{ item.quantity }}</span>
        <span>Rp {{ formatPrice(item.subtotal) }}</span>
      </div>
      <hr class="my-2">
      <div class="flex justify-between text-sm"><span>Subtotal</span><span>Rp {{ formatPrice(order.subtotal) }}</span></div>
      <div class="flex justify-between text-sm"><span>Ongkir</span><span>Rp {{ formatPrice(order.shipping_cost) }}</span></div>
      <div v-if="order.point_redeemed" class="flex justify-between text-sm text-red-600">
        <span>Poin dipakai</span><span>-{{ order.point_redeemed }}</span>
      </div>
      <div class="flex justify-between font-bold mt-2">
        <span>Total</span><span>Rp {{ formatPrice(order.total) }}</span>
      </div>
    </div>

    <div v-if="order.payment" class="border rounded-lg p-4 mb-4">
      <h3 class="font-semibold mb-2">Pembayaran</h3>
      <p class="text-sm">Status: {{ order.payment.status_label }}</p>
      <p class="text-sm">Rekening: {{ order.payment.payment_account?.bank_name }} - {{ order.payment.payment_account?.account_number }}</p>
      <p class="text-sm">a.n. {{ order.payment.payment_account?.account_name }}</p>
      <div v-if="order.payment.status === 1" class="mt-3">
        <form @submit.prevent="uploadPayment" class="space-y-3">
          <div>
            <label class="block text-sm font-medium mb-1">Upload Bukti Transfer</label>
            <input ref="fileInput" type="file" accept="image/*" class="border rounded px-3 py-2 w-full" required>
          </div>
          <button type="submit" class="bg-gray-900 text-white px-4 py-2 rounded text-sm hover:bg-gray-800">
            Upload Bukti
          </button>
        </form>
      </div>
      <div v-if="order.payment.proof_url" class="mt-3">
        <a :href="order.payment.proof_url" target="_blank" class="text-blue-600 text-sm hover:underline">Lihat Bukti Transfer</a>
      </div>
      <p v-if="order.payment.rejected_reason" class="text-red-600 text-sm mt-2">
        Alasan ditolak: {{ order.payment.rejected_reason }}
      </p>
    </div>

    <div v-if="order.shipment" class="border rounded-lg p-4">
      <h3 class="font-semibold mb-2">Pengiriman</h3>
      <p class="text-sm">{{ order.shipment.courier_name }} - {{ order.shipment.tracking_number || '-' }}</p>
      <p class="text-sm">Status: {{ order.shipment.status_label }}</p>
      <div v-if="order.shipment.tracking_logs?.length" class="mt-3">
        <h4 class="text-sm font-medium mb-2">Tracking</h4>
        <div v-for="log in order.shipment.tracking_logs" :key="log.created_at" class="border-l-2 border-gray-300 pl-3 mb-2">
          <p class="text-sm font-medium">{{ log.status_label }}</p>
          <p v-if="log.location" class="text-xs text-gray-500">{{ log.location }}</p>
          <p v-if="log.note" class="text-xs text-gray-600">{{ log.note }}</p>
          <p class="text-xs text-gray-400">{{ new Date(log.created_at).toLocaleString('id-ID') }}</p>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="text-center py-12 text-gray-500">Memuat detail pesanan...</div>
</template>

<script setup>
const route = useRoute()
const api = useApi()
definePageMeta({ middleware: 'auth' })

const order = ref(null)
const fileInput = ref(null)

const { data } = await useAsyncData(`order-${route.params.id}`,
  () => api.get(`/orders/${route.params.id}`))
order.value = data.value

function formatPrice(p) { return new Intl.NumberFormat('id-ID').format(p) }
function statusColor(s) {
  return ['text-yellow-600', 'text-blue-600', 'text-sky-600', 'text-purple-600', 'text-green-600', 'text-red-600'][s - 1] || ''
}

async function uploadPayment() {
  const file = fileInput.value?.files?.[0]
  if (!file) return
  try {
    const formData = new FormData()
    formData.append('payment_account_id', order.value.payment?.payment_account?.id || '')
    formData.append('proof', file)
    await api.upload(`/orders/${route.params.id}/payment`, formData)
    alert('Bukti pembayaran berhasil diupload!')
    refreshNuxtData(`order-${route.params.id}`)
  } catch (e) {
    alert(e.message)
  }
}
</script>
