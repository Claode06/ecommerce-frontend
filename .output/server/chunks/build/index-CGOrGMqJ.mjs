import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { withAsyncContext, withCtx, createTextVNode, openBlock, createBlock, createVNode, unref, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { u as useApi } from './useApi-CXp9YT-I.mjs';
import { u as useAsyncData } from './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import './auth-04a_Nv3R.mjs';
import 'pinia';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';
import '@vue/shared';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const api = useApi();
    const { data: products } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("home-products", () => api.get("/products?per_page=8").then((r) => r.data))), __temp = await __temp, __restore(), __temp);
    const formatPrice = (price) => new Intl.NumberFormat("id-ID").format(price);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500 via-teal-500 to-emerald-400 mb-12"><div class="absolute inset-0 bg-[url(&#39;data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+&#39;)] opacity-30"></div><div class="relative px-6 py-16 sm:py-20 sm:px-12 text-center"><h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"> C-Commerce </h1><p class="text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto mb-8">Parfum premium untuk setiap momen spesial Anda</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "inline-flex items-center gap-2 px-8 py-3 bg-white text-sky-700 font-semibold rounded-xl shadow-lg shadow-sky-900/20 hover:shadow-xl hover:shadow-sky-900/30 hover:-translate-y-0.5 transition-all active:scale-[0.98]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Jelajahi Produk <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"${_scopeId}></path></svg>`);
          } else {
            return [
              createTextVNode(" Jelajahi Produk "),
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M13 7l5 5m0 0l-5 5m5-5H6"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section><section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"><div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md hover:-translate-y-0.5 transition-all"><div class="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-4"><svg class="w-6 h-6 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div><h3 class="font-semibold text-lg text-gray-900 mb-2">Koleksi Terkurasi</h3><p class="text-gray-500 text-sm leading-relaxed">Produk parfum original dari brand ternama dunia, dipilih khusus untuk Anda</p></div><div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md hover:-translate-y-0.5 transition-all"><div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4"><svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div><h3 class="font-semibold text-lg text-gray-900 mb-2">Pengiriman Cepat</h3><p class="text-gray-500 text-sm leading-relaxed">Dikirim dari gudang terdekat dengan tracking real-time ke lokasi Anda</p></div><div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md hover:-translate-y-0.5 transition-all"><div class="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4"><svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path></svg></div><h3 class="font-semibold text-lg text-gray-900 mb-2">Poin Reward</h3><p class="text-gray-500 text-sm leading-relaxed">Setiap pembelian memberikan poin yang bisa ditukarkan di pesanan berikutnya</p></div></section><section class="mb-12"><div class="flex items-center justify-between mb-6"><h2 class="text-2xl font-bold text-gray-900">Produk Terbaru</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "text-sm font-medium text-sky-600 hover:text-sky-700 transition-colors flex items-center gap-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Lihat Semua <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"${_scopeId}></path></svg>`);
          } else {
            return [
              createTextVNode(" Lihat Semua "),
              (openBlock(), createBlock("svg", {
                class: "w-4 h-4",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M9 5l7 7-7 7"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(unref(products), (product) => {
        _push(`<div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/products/${product.slug}`,
          class: "block"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="aspect-[4/3] bg-slate-50 overflow-hidden"${_scopeId}><img${ssrRenderAttr("src", product.thumbnail)}${ssrRenderAttr("alt", product.name)} class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"${_scopeId}></div><div class="p-4"${_scopeId}><p class="text-xs text-sky-600 font-medium mb-1"${_scopeId}>${ssrInterpolate(product.brand?.name)}</p><h3 class="font-semibold text-sm text-gray-900 mb-1 truncate"${_scopeId}>${ssrInterpolate(product.name)}</h3><p class="text-base font-bold text-gray-900"${_scopeId}>Rp ${ssrInterpolate(formatPrice(product.min_price))}</p></div>`);
            } else {
              return [
                createVNode("div", { class: "aspect-[4/3] bg-slate-50 overflow-hidden" }, [
                  createVNode("img", {
                    src: product.thumbnail,
                    alt: product.name,
                    class: "w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  }, null, 8, ["src", "alt"])
                ]),
                createVNode("div", { class: "p-4" }, [
                  createVNode("p", { class: "text-xs text-sky-600 font-medium mb-1" }, toDisplayString(product.brand?.name), 1),
                  createVNode("h3", { class: "font-semibold text-sm text-gray-900 mb-1 truncate" }, toDisplayString(product.name), 1),
                  createVNode("p", { class: "text-base font-bold text-gray-900" }, "Rp " + toDisplayString(formatPrice(product.min_price)), 1)
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div></section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CGOrGMqJ.mjs.map
