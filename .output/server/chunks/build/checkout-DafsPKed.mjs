import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, reactive, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
import './server.mjs';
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
  __name: "checkout",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const cartItems = ref([]);
    const warehouses = ref([]);
    const paymentAccounts = ref([]);
    const subtotal = ref(0);
    const loading = ref(true);
    const submitting = ref(false);
    const error = ref("");
    const form = reactive({
      warehouse_id: "",
      shipping_address: "",
      shipping_note: "",
      shipping_cost: 15e3,
      payment_account_id: null
    });
    function formatPrice(p) {
      return p ? new Intl.NumberFormat("id-ID").format(p) : "0";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 class="text-2xl font-bold mb-6">Checkout</h1>`);
      if (unref(loading)) {
        _push(`<div class="text-center py-12 text-gray-500">Memuat data...</div>`);
      } else {
        _push(`<div><form class="grid grid-cols-1 lg:grid-cols-2 gap-6"><div class="space-y-4"><div><label class="block text-sm font-medium mb-1">Gudang Pengiriman</label><select class="w-full border rounded px-3 py-2" required><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).warehouse_id) ? ssrLooseContain(unref(form).warehouse_id, "") : ssrLooseEqual(unref(form).warehouse_id, "")) ? " selected" : ""}>Pilih Gudang</option><!--[-->`);
        ssrRenderList(unref(warehouses), (wh) => {
          _push(`<option${ssrRenderAttr("value", wh.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).warehouse_id) ? ssrLooseContain(unref(form).warehouse_id, wh.id) : ssrLooseEqual(unref(form).warehouse_id, wh.id)) ? " selected" : ""}>${ssrInterpolate(wh.name)} - ${ssrInterpolate(wh.city)}, ${ssrInterpolate(wh.province)}</option>`);
        });
        _push(`<!--]--></select></div><div><label class="block text-sm font-medium mb-1">Alamat Pengiriman</label><textarea rows="3" class="w-full border rounded px-3 py-2" required placeholder="Nama jalan, nomor, kelurahan, kecamatan, kota, provinsi">${ssrInterpolate(unref(form).shipping_address)}</textarea></div><div><label class="block text-sm font-medium mb-1">Catatan Pengiriman (opsional)</label><textarea rows="2" class="w-full border rounded px-3 py-2" placeholder="Contoh: Titipkan ke satpam">${ssrInterpolate(unref(form).shipping_note)}</textarea></div><div><label class="block text-sm font-medium mb-1">Biaya Kirim (Rp)</label><input${ssrRenderAttr("value", unref(form).shipping_cost)} type="number" min="0" class="w-full border rounded px-3 py-2" required></div></div><div class="space-y-4"><div class="border rounded-lg p-6"><h3 class="font-semibold mb-4">Ringkasan Pesanan</h3>`);
        if (unref(cartItems).length) {
          _push(`<div><!--[-->`);
          ssrRenderList(unref(cartItems), (item) => {
            _push(`<div class="flex justify-between text-sm mb-2"><span>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: `/products/${item.product?.slug}`,
              class: "text-blue-600 hover:underline"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.product?.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.product?.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`<span class="text-gray-500"> - ${ssrInterpolate(item.variant?.label)} x${ssrInterpolate(item.quantity)}</span></span><span>Rp ${ssrInterpolate(formatPrice((item.variant?.override_price || item.variant?.price || 0) * item.quantity))}</span></div>`);
          });
          _push(`<!--]--><hr class="my-3"><div class="flex justify-between mb-1"><span class="text-gray-600">Subtotal</span><span>Rp ${ssrInterpolate(formatPrice(unref(subtotal)))}</span></div><div class="flex justify-between mb-1"><span class="text-gray-600">Ongkir</span><span>Rp ${ssrInterpolate(formatPrice(unref(form).shipping_cost))}</span></div><div class="flex justify-between font-bold text-lg mt-2 pt-2 border-t"><span>Total</span><span>Rp ${ssrInterpolate(formatPrice(unref(subtotal) + unref(form).shipping_cost))}</span></div></div>`);
        } else {
          _push(`<div class="text-gray-500 text-sm py-4 text-center">Keranjang kosong.`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/products",
            class: "text-blue-600 hover:underline block mt-2"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Belanja Sekarang`);
              } else {
                return [
                  createTextVNode("Belanja Sekarang")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        }
        _push(`</div>`);
        if (unref(paymentAccounts).length) {
          _push(`<div class="border rounded-lg p-6"><h3 class="font-semibold mb-4">Rekening Tujuan Transfer</h3><p class="text-xs text-gray-500 mb-3">Transfer ke salah satu rekening di bawah setelah pesanan dibuat</p><!--[-->`);
          ssrRenderList(unref(paymentAccounts), (acc) => {
            _push(`<div class="flex items-center gap-2 mb-2"><input type="radio"${ssrRenderAttr("value", acc.id)}${ssrIncludeBooleanAttr(ssrLooseEqual(unref(form).payment_account_id, acc.id)) ? " checked" : ""}><label class="text-sm">${ssrInterpolate(acc.bank_name)} - ${ssrInterpolate(acc.account_number)}<br><span class="text-xs text-gray-500">a.n. ${ssrInterpolate(acc.account_name)}</span></label></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(error)) {
          _push(`<p class="text-red-600 text-sm">${ssrInterpolate(unref(error))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="submit" class="w-full bg-gray-900 text-white py-3 rounded hover:bg-gray-800 mt-4"${ssrIncludeBooleanAttr(unref(submitting) || !unref(cartItems).length) ? " disabled" : ""}>${ssrInterpolate(unref(submitting) ? "Memproses..." : "Buat Pesanan")}</button></div></form></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/checkout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=checkout-DafsPKed.mjs.map
