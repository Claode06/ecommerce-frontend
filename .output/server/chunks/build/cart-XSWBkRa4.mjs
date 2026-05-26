import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  __name: "cart",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const items = ref([]);
    const cartTotal = ref(0);
    const loading = ref(true);
    function formatPrice(p) {
      return p ? new Intl.NumberFormat("id-ID").format(p) : "0";
    }
    function totalPrice(item) {
      const price = item.variant?.override_price || item.variant?.price || 0;
      return price * item.quantity;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 class="text-2xl font-bold text-gray-900 mb-6">Keranjang Belanja</h1>`);
      if (unref(loading)) {
        _push(`<div class="text-center py-16"><div class="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div><p class="text-gray-500 mt-3">Memuat keranjang...</p></div>`);
      } else if (!unref(items).length) {
        _push(`<div class="text-center py-16"><svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"></path></svg><p class="text-gray-500 font-medium mb-4">Keranjang belanja kosong</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-sky-600 to-teal-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-sky-100 transition-all"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Belanja Sekarang `);
            } else {
              return [
                createTextVNode(" Belanja Sekarang ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><div class="lg:col-span-2 space-y-4"><!--[-->`);
        ssrRenderList(unref(items), (item) => {
          _push(`<div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 hover:shadow-md transition-shadow">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.product?.slug}`,
            class: "w-20 h-20 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", item.product?.thumbnail)} class="w-full h-full object-cover"${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: item.product?.thumbnail,
                    class: "w-full h-full object-cover"
                  }, null, 8, ["src"])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="flex-1 min-w-0">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.product?.slug}`,
            class: "font-semibold text-sm text-gray-900 hover:text-sky-600 transition-colors truncate block"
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
          _push(`<p class="text-xs text-gray-500">${ssrInterpolate(item.variant?.label)}</p><div class="flex items-center gap-2 mt-2"><div class="flex items-center border border-gray-200 rounded-lg overflow-hidden"><button${ssrIncludeBooleanAttr(item.quantity <= 1) ? " disabled" : ""} class="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-slate-50 text-sm disabled:opacity-30">−</button><span class="w-10 h-8 flex items-center justify-center text-sm font-medium border-x border-gray-200 bg-white">${ssrInterpolate(item.quantity)}</span><button class="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-slate-50 text-sm">+</button></div><button class="text-xs text-rose-600 hover:text-rose-700 font-medium ml-2">Hapus</button></div></div><div class="text-right flex-shrink-0"><p class="font-semibold text-sm">Rp ${ssrInterpolate(formatPrice(totalPrice(item)))}</p></div></div>`);
        });
        _push(`<!--]--></div><div class="lg:col-span-1"><div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24"><h3 class="font-semibold text-gray-900 mb-4">Ringkasan Belanja</h3><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-600">Total Item</span><span class="text-sm font-medium">${ssrInterpolate(unref(items).length)} item</span></div><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-600">Total Harga</span><span class="font-bold text-lg">Rp ${ssrInterpolate(formatPrice(unref(cartTotal)))}</span></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/checkout",
          class: "mt-4 w-full py-2.5 bg-gradient-to-r from-sky-600 to-teal-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-sky-100 transition-all block text-center"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Lanjut ke Checkout `);
            } else {
              return [
                createTextVNode(" Lanjut ke Checkout ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cart-XSWBkRa4.mjs.map
