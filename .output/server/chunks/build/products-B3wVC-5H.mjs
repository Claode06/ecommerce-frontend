import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, reactive, computed, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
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
  __name: "products",
  __ssrInlineRender: true,
  setup(__props) {
    const api = useApi();
    const products = ref([]);
    const categories = ref([]);
    const meta = ref(null);
    const loading = ref(true);
    const filters = reactive({ search: "", category_id: "", gender: "", sort: "newest" });
    const hasActiveFilters = computed(() => filters.search || filters.category_id || filters.gender);
    useAsyncData("categories-list", () => api.get("/categories").then((r) => r.data)).then(({ data }) => {
      categories.value = data.value;
    });
    loadProducts();
    function formatPrice(price) {
      return new Intl.NumberFormat("id-ID").format(price);
    }
    function buildQuery() {
      const q = new URLSearchParams();
      if (filters.search) q.set("search", filters.search);
      if (filters.category_id) q.set("category_id", filters.category_id);
      if (filters.gender) q.set("gender", filters.gender);
      if (filters.sort) q.set("sort", filters.sort);
      return q.toString();
    }
    async function loadProducts(page = 1) {
      loading.value = true;
      try {
        const res = await api.get(`/products?${buildQuery()}&page=${page}&per_page=12`);
        products.value = res.data;
        meta.value = res.meta;
      } catch {
        products.value = [];
      } finally {
        loading.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"><h1 class="text-2xl font-bold text-gray-900">Katalog Produk</h1><div class="flex items-center gap-2"><select class="border border-gray-200 rounded-xl px-4 py-2 text-sm bg-white focus:ring-2 focus:ring-sky-400 outline-none"><option value="newest"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).sort) ? ssrLooseContain(unref(filters).sort, "newest") : ssrLooseEqual(unref(filters).sort, "newest")) ? " selected" : ""}>Terbaru</option><option value="price_asc"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).sort) ? ssrLooseContain(unref(filters).sort, "price_asc") : ssrLooseEqual(unref(filters).sort, "price_asc")) ? " selected" : ""}>Harga Terendah</option><option value="price_desc"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).sort) ? ssrLooseContain(unref(filters).sort, "price_desc") : ssrLooseEqual(unref(filters).sort, "price_desc")) ? " selected" : ""}>Harga Tertinggi</option></select></div></div><div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6"><div class="flex flex-wrap gap-3"><div class="relative flex-1 min-w-[200px]"><svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg><input${ssrRenderAttr("value", unref(filters).search)} placeholder="Cari produk..." class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-sky-400 outline-none"></div><select class="border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-sky-400 outline-none"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filters).category_id) ? ssrLooseContain(unref(filters).category_id, "") : ssrLooseEqual(unref(filters).category_id, "")) ? " selected" : ""}>Semua Kategori</option><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<option${ssrRenderAttr("value", cat.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(filters).category_id) ? ssrLooseContain(unref(filters).category_id, cat.id) : ssrLooseEqual(unref(filters).category_id, cat.id)) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
      });
      _push(`<!--]--></select><select class="border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:ring-2 focus:ring-sky-400 outline-none"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filters).gender) ? ssrLooseContain(unref(filters).gender, "") : ssrLooseEqual(unref(filters).gender, "")) ? " selected" : ""}>Semua Gender</option><option value="1"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).gender) ? ssrLooseContain(unref(filters).gender, "1") : ssrLooseEqual(unref(filters).gender, "1")) ? " selected" : ""}>Wanita</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).gender) ? ssrLooseContain(unref(filters).gender, "2") : ssrLooseEqual(unref(filters).gender, "2")) ? " selected" : ""}>Pria</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).gender) ? ssrLooseContain(unref(filters).gender, "3") : ssrLooseEqual(unref(filters).gender, "3")) ? " selected" : ""}>Unisex</option></select>`);
      if (unref(hasActiveFilters)) {
        _push(`<button class="px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"> Reset Filter </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (unref(loading)) {
        _push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
        ssrRenderList(8, (n) => {
          _push(`<div class="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse"><div class="aspect-[4/3] bg-gray-100"></div><div class="p-4 space-y-2"><div class="h-3 bg-gray-100 rounded w-1/3"></div><div class="h-4 bg-gray-100 rounded w-3/4"></div><div class="h-4 bg-gray-100 rounded w-1/4"></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (unref(products).length === 0) {
        _push(`<div class="text-center py-16"><svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg><p class="text-gray-500 font-medium">Tidak ada produk ditemukan</p><p class="text-gray-400 text-sm mt-1">Coba ubah filter pencarian Anda</p></div>`);
      } else {
        _push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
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
        _push(`<!--]--></div>`);
      }
      if (unref(meta) && unref(meta).last_page > 1) {
        _push(`<div class="flex justify-center gap-2 mt-8"><!--[-->`);
        ssrRenderList(unref(meta).last_page, (p) => {
          _push(`<button class="${ssrRenderClass([p === unref(meta).current_page ? "bg-sky-600 text-white shadow-md shadow-sky-100" : "border border-gray-200 text-gray-600 hover:border-sky-300 hover:text-sky-600", "w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-all"])}">${ssrInterpolate(p)}</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=products-B3wVC-5H.mjs.map
