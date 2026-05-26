import { ref, withAsyncContext, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { c as useRoute, u as useAsyncData } from './server.mjs';
import { u as useApi } from './useApi-CXp9YT-I.mjs';
import { u as useAuthStore } from './auth-04a_Nv3R.mjs';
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

const _sfc_main = {
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const api = useApi();
    useAuthStore();
    const product = ref(null);
    const selectedVariant = ref(null);
    const quantity = ref(1);
    const selectedImage = ref(null);
    const { data } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      `product-${route.params.slug}`,
      () => api.get(`/products/${route.params.slug}`)
    )), __temp = await __temp, __restore(), __temp);
    product.value = data.value;
    function formatPrice(p) {
      return new Intl.NumberFormat("id-ID").format(p);
    }
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(product)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12" }, _attrs))}><div><div class="aspect-[4/3] bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-4"><img${ssrRenderAttr("src", unref(selectedImage) || unref(product).thumbnail)}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-cover"></div>`);
        if (unref(product).images?.length) {
          _push(`<div class="grid grid-cols-4 gap-3"><!--[-->`);
          ssrRenderList(unref(product).images, (img, i) => {
            _push(`<button class="${ssrRenderClass([unref(selectedImage) === img ? "border-sky-500 shadow-md shadow-indigo-100" : "border-gray-200 hover:border-gray-300", "aspect-square rounded-xl overflow-hidden border-2 transition-all"])}"><img${ssrRenderAttr("src", img)} class="w-full h-full object-cover"></button>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div><p class="text-sm font-medium text-sky-600 mb-1">${ssrInterpolate(unref(product).brand?.name)} · ${ssrInterpolate(["Wanita", "Pria", "Unisex"][unref(product).gender - 1])}</p><h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">${ssrInterpolate(unref(product).name)}</h1>`);
        if (unref(product).description) {
          _push(`<div class="prose prose-sm text-gray-600 mb-6"><p>${ssrInterpolate(unref(product).description)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(product).features) {
          _push(`<div class="bg-slate-50 rounded-xl p-4 mb-6"><p class="text-sm text-gray-700 whitespace-pre-line">${ssrInterpolate(unref(product).features)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="mb-6"><h3 class="text-sm font-semibold text-gray-800 mb-3">Pilih Varian</h3><div class="grid grid-cols-1 sm:grid-cols-3 gap-3"><!--[-->`);
        ssrRenderList(unref(product).variants, (variant) => {
          _push(`<button${ssrIncludeBooleanAttr(!variant.stock) ? " disabled" : ""} class="${ssrRenderClass([unref(selectedVariant)?.id === variant.id ? "border-sky-500 bg-sky-50 shadow-sm shadow-indigo-100" : variant.stock ? "border-gray-200 hover:border-sky-300 bg-white" : "border-gray-100 bg-slate-50 opacity-60 cursor-not-allowed", "relative flex flex-col items-center p-4 rounded-xl border-2 text-center transition-all"])}"><span class="text-sm font-medium text-gray-900">${ssrInterpolate(variant.label)}</span><div class="mt-1">`);
          if (variant.override_price) {
            _push(`<span class="text-sm font-bold text-rose-600">Rp ${ssrInterpolate(formatPrice(variant.override_price))}</span>`);
          } else {
            _push(`<span class="text-sm font-bold text-gray-900">Rp ${ssrInterpolate(formatPrice(variant.price))}</span>`);
          }
          _push(`</div>`);
          if (variant.override_price) {
            _push(`<span class="text-xs text-gray-400 line-through">Rp ${ssrInterpolate(formatPrice(variant.price))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<span class="text-xs text-gray-500 mt-1">${ssrInterpolate(variant.stock > 0 ? "Stok: " + variant.stock : "Habis")}</span>`);
          if (variant.override_price) {
            _push(`<div class="absolute -top-1.5 -right-1.5"><span class="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white shadow-sm">SALE</span></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div></div><div class="flex gap-3 mb-8"><div class="flex items-center border border-gray-200 rounded-xl overflow-hidden"><button class="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-slate-50 transition-colors"${ssrIncludeBooleanAttr(unref(quantity) <= 1) ? " disabled" : ""}>−</button><input type="number"${ssrRenderAttr("value", unref(quantity))} min="1"${ssrRenderAttr("max", unref(selectedVariant)?.stock || 1)} class="w-14 h-10 text-center text-sm font-medium border-x border-gray-200 outline-none"><button class="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-slate-50 transition-colors"${ssrIncludeBooleanAttr(unref(quantity) >= (unref(selectedVariant)?.stock || 1)) ? " disabled" : ""}>+</button></div><button class="flex-1 py-2.5 bg-gradient-to-r from-sky-600 to-teal-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-sky-100 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"${ssrIncludeBooleanAttr(!unref(selectedVariant) || !unref(selectedVariant).stock) ? " disabled" : ""}>${ssrInterpolate(unref(selectedVariant)?.stock ? "Tambah ke Keranjang" : "Stok Habis")}</button></div>`);
        if (unref(product).reviews?.length) {
          _push(`<div class="border-t border-gray-200 pt-6"><h3 class="text-base font-semibold text-gray-900 mb-4"> Ulasan <span class="text-gray-400 font-normal">(${ssrInterpolate(unref(product).avg_rating ? unref(product).avg_rating.toFixed(1) : "-")} ★)</span></h3><div class="space-y-4"><!--[-->`);
          ssrRenderList(unref(product).reviews, (review) => {
            _push(`<div class="bg-slate-50 rounded-xl p-4"><div class="flex items-center gap-2 mb-1"><div class="w-7 h-7 bg-sky-100 rounded-full flex items-center justify-center"><span class="text-xs font-medium text-sky-600">${ssrInterpolate(review.user?.name?.[0] || "?")}</span></div><span class="text-sm font-medium text-gray-800">${ssrInterpolate(review.user?.name)}</span><span class="text-yellow-500 text-sm ml-auto">${ssrInterpolate("★".repeat(review.rating))}${ssrInterpolate("☆".repeat(5 - review.rating))}</span></div>`);
            if (review.reason) {
              _push(`<p class="text-sm text-gray-600 mt-1 ml-9">${ssrInterpolate(review.reason)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse" }, _attrs))}><div class="aspect-[4/3] bg-gray-100 rounded-2xl"></div><div class="space-y-4"><div class="h-4 bg-gray-100 rounded w-1/4"></div><div class="h-8 bg-gray-100 rounded w-3/4"></div><div class="h-20 bg-gray-100 rounded"></div><div class="h-12 bg-gray-100 rounded-xl"></div></div></div>`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-CEXY-Nmy.mjs.map
