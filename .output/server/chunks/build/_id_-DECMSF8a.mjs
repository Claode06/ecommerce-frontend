import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, withAsyncContext, unref, mergeProps, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { c as useRoute, u as useAsyncData } from './server.mjs';
import { u as useApi } from './useApi-CXp9YT-I.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'pinia';
import 'vue-router';
import '@vue/shared';
import './auth-04a_Nv3R.mjs';

const _sfc_main = {
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const api = useApi();
    const order = ref(null);
    ref(null);
    const { data } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      `order-${route.params.id}`,
      () => api.get(`/orders/${route.params.id}`)
    )), __temp = await __temp, __restore(), __temp);
    order.value = data.value;
    function formatPrice(p) {
      return new Intl.NumberFormat("id-ID").format(p);
    }
    function statusColor(s) {
      return ["text-yellow-600", "text-blue-600", "text-sky-600", "text-purple-600", "text-green-600", "text-red-600"][s - 1] || "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      if (unref(order)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-3xl mx-auto" }, _attrs))}>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          class: "text-blue-600 text-sm hover:underline mb-4 inline-block"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`← Kembali`);
            } else {
              return [
                createTextVNode("← Kembali")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<h1 class="text-2xl font-bold mb-2">Pesanan #${ssrInterpolate(unref(order).order_number)}</h1><p class="${ssrRenderClass([statusColor(unref(order).status), "text-sm mb-6"])}">${ssrInterpolate(unref(order).status_label)}</p><div class="border rounded-lg p-4 mb-4"><h3 class="font-semibold mb-3">Item Pesanan</h3><!--[-->`);
        ssrRenderList(unref(order).items, (item) => {
          _push(`<div class="flex justify-between text-sm border-b py-2 last:border-0"><span>${ssrInterpolate(item.product_name)} - ${ssrInterpolate(item.variant_label)} x${ssrInterpolate(item.quantity)}</span><span>Rp ${ssrInterpolate(formatPrice(item.subtotal))}</span></div>`);
        });
        _push(`<!--]--><hr class="my-2"><div class="flex justify-between text-sm"><span>Subtotal</span><span>Rp ${ssrInterpolate(formatPrice(unref(order).subtotal))}</span></div><div class="flex justify-between text-sm"><span>Ongkir</span><span>Rp ${ssrInterpolate(formatPrice(unref(order).shipping_cost))}</span></div>`);
        if (unref(order).point_redeemed) {
          _push(`<div class="flex justify-between text-sm text-red-600"><span>Poin dipakai</span><span>-${ssrInterpolate(unref(order).point_redeemed)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex justify-between font-bold mt-2"><span>Total</span><span>Rp ${ssrInterpolate(formatPrice(unref(order).total))}</span></div></div>`);
        if (unref(order).payment) {
          _push(`<div class="border rounded-lg p-4 mb-4"><h3 class="font-semibold mb-2">Pembayaran</h3><p class="text-sm">Status: ${ssrInterpolate(unref(order).payment.status_label)}</p><p class="text-sm">Rekening: ${ssrInterpolate(unref(order).payment.payment_account?.bank_name)} - ${ssrInterpolate(unref(order).payment.payment_account?.account_number)}</p><p class="text-sm">a.n. ${ssrInterpolate(unref(order).payment.payment_account?.account_name)}</p>`);
          if (unref(order).payment.status === 1) {
            _push(`<div class="mt-3"><form class="space-y-3"><div><label class="block text-sm font-medium mb-1">Upload Bukti Transfer</label><input type="file" accept="image/*" class="border rounded px-3 py-2 w-full" required></div><button type="submit" class="bg-gray-900 text-white px-4 py-2 rounded text-sm hover:bg-gray-800"> Upload Bukti </button></form></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(order).payment.proof_url) {
            _push(`<div class="mt-3"><a${ssrRenderAttr("href", unref(order).payment.proof_url)} target="_blank" class="text-blue-600 text-sm hover:underline">Lihat Bukti Transfer</a></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(order).payment.rejected_reason) {
            _push(`<p class="text-red-600 text-sm mt-2"> Alasan ditolak: ${ssrInterpolate(unref(order).payment.rejected_reason)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(order).shipment) {
          _push(`<div class="border rounded-lg p-4"><h3 class="font-semibold mb-2">Pengiriman</h3><p class="text-sm">${ssrInterpolate(unref(order).shipment.courier_name)} - ${ssrInterpolate(unref(order).shipment.tracking_number || "-")}</p><p class="text-sm">Status: ${ssrInterpolate(unref(order).shipment.status_label)}</p>`);
          if (unref(order).shipment.tracking_logs?.length) {
            _push(`<div class="mt-3"><h4 class="text-sm font-medium mb-2">Tracking</h4><!--[-->`);
            ssrRenderList(unref(order).shipment.tracking_logs, (log) => {
              _push(`<div class="border-l-2 border-gray-300 pl-3 mb-2"><p class="text-sm font-medium">${ssrInterpolate(log.status_label)}</p>`);
              if (log.location) {
                _push(`<p class="text-xs text-gray-500">${ssrInterpolate(log.location)}</p>`);
              } else {
                _push(`<!---->`);
              }
              if (log.note) {
                _push(`<p class="text-xs text-gray-600">${ssrInterpolate(log.note)}</p>`);
              } else {
                _push(`<!---->`);
              }
              _push(`<p class="text-xs text-gray-400">${ssrInterpolate(new Date(log.created_at).toLocaleString("id-ID"))}</p></div>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "text-center py-12 text-gray-500" }, _attrs))}>Memuat detail pesanan...</div>`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/orders/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-DECMSF8a.mjs.map
