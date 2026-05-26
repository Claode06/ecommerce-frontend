import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, mergeProps, withCtx, createVNode, openBlock, createBlock, createTextVNode, unref, toDisplayString, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderSlot } from 'vue/server-renderer';
import { u as useAuthStore } from './auth-04a_Nv3R.mjs';
import { u as useAuth } from './useAuth-D8SZ1lTO.mjs';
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
import './useApi-CXp9YT-I.mjs';

const _sfc_main = {
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    useAuth();
    const mobileOpen = ref(false);
    const cartCount = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex flex-col bg-slate-50" }, _attrs))}><header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/60 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-16">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-2.5"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="w-8 h-8 bg-gradient-to-br from-sky-600 to-teal-600 rounded-lg flex items-center justify-center shadow-md shadow-sky-100"${_scopeId}><svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"${_scopeId}></path></svg></div><span class="text-xl font-bold bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent"${_scopeId}>C-Commerce</span>`);
          } else {
            return [
              createVNode("div", { class: "w-8 h-8 bg-gradient-to-br from-sky-600 to-teal-600 rounded-lg flex items-center justify-center shadow-md shadow-sky-100" }, [
                (openBlock(), createBlock("svg", {
                  class: "w-4 h-4 text-white",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  })
                ]))
              ]),
              createVNode("span", { class: "text-xl font-bold bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent" }, "C-Commerce")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden md:flex items-center gap-1">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Produk`);
          } else {
            return [
              createTextVNode("Produk")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors relative"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Keranjang `);
            if (unref(cartCount)) {
              _push2(`<span class="absolute -top-0.5 -right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm shadow-rose-200"${_scopeId}>${ssrInterpolate(unref(cartCount))}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createTextVNode(" Keranjang "),
              unref(cartCount) ? (openBlock(), createBlock("span", {
                key: 0,
                class: "absolute -top-0.5 -right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm shadow-rose-200"
              }, toDisplayString(unref(cartCount)), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(authStore).token) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          class: "px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Pesanan`);
            } else {
              return [
                createTextVNode("Pesanan")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/profile",
          class: "px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Profil`);
            } else {
              return [
                createTextVNode("Profil")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<button class="ml-2 px-4 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">Logout</button><!--]-->`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "px-4 py-2 text-sm font-medium text-gray-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Login`);
            } else {
              return [
                createTextVNode("Login")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/register",
          class: "px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-600 to-teal-600 rounded-lg hover:shadow-lg hover:shadow-sky-100 transition-all"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Daftar`);
            } else {
              return [
                createTextVNode("Daftar")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</nav><button class="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg></button></div></div><div class="md:hidden border-t border-gray-100 bg-white shadow-lg" style="${ssrRenderStyle(unref(mobileOpen) ? null : { display: "none" })}"><div class="px-4 py-3 space-y-1">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        "on@click": ($event) => mobileOpen.value = false,
        class: "block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Produk`);
          } else {
            return [
              createTextVNode("Produk")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        onClick: ($event) => mobileOpen.value = false,
        class: "block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Keranjang `);
            if (unref(cartCount)) {
              _push2(`<span class="ml-1 text-xs text-rose-600 font-semibold"${_scopeId}>(${ssrInterpolate(unref(cartCount))})</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createTextVNode(" Keranjang "),
              unref(cartCount) ? (openBlock(), createBlock("span", {
                key: 0,
                class: "ml-1 text-xs text-rose-600 font-semibold"
              }, "(" + toDisplayString(unref(cartCount)) + ")", 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(authStore).token) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          onClick: ($event) => mobileOpen.value = false,
          class: "block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Pesanan`);
            } else {
              return [
                createTextVNode("Pesanan")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/profile",
          onClick: ($event) => mobileOpen.value = false,
          class: "block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Profil`);
            } else {
              return [
                createTextVNode("Profil")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<button class="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors">Logout</button><!--]-->`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          onClick: ($event) => mobileOpen.value = false,
          class: "block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Login`);
            } else {
              return [
                createTextVNode("Login")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/register",
          onClick: ($event) => mobileOpen.value = false,
          class: "block px-3 py-2.5 rounded-lg text-sm font-medium text-center text-white bg-gradient-to-r from-sky-600 to-teal-600 rounded-lg mt-1"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Daftar`);
            } else {
              return [
                createTextVNode("Daftar")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</div></div></header><main class="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 lg:py-8">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="bg-white border-t border-gray-200 mt-auto"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"><div class="col-span-1 sm:col-span-2 lg:col-span-1"><div class="flex items-center gap-2 mb-3"><div class="w-7 h-7 bg-gradient-to-br from-sky-600 to-teal-600 rounded flex items-center justify-center"><svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg></div><span class="text-lg font-bold bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent">C-Commerce</span></div><p class="text-sm text-gray-500 leading-relaxed">Platform e-commerce parfum premium dengan koleksi terkurasi dari brand ternama dunia.</p></div><div><h4 class="text-xs font-semibold uppercase tracking-wider text-gray-800 mb-3">Belanja</h4><ul class="space-y-2"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Semua Produk`);
          } else {
            return [
              createTextVNode("Semua Produk")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?gender=1",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Wanita`);
          } else {
            return [
              createTextVNode("Wanita")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?gender=2",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Pria`);
          } else {
            return [
              createTextVNode("Pria")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?gender=3",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Unisex`);
          } else {
            return [
              createTextVNode("Unisex")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="text-xs font-semibold uppercase tracking-wider text-gray-800 mb-3">Akun</h4><ul class="space-y-2"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/profile",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Profil Saya`);
          } else {
            return [
              createTextVNode("Profil Saya")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Pesanan`);
          } else {
            return [
              createTextVNode("Pesanan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Keranjang`);
          } else {
            return [
              createTextVNode("Keranjang")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/points",
        class: "text-sm text-gray-500 hover:text-sky-600 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Poin Reward`);
          } else {
            return [
              createTextVNode("Poin Reward")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="text-xs font-semibold uppercase tracking-wider text-gray-800 mb-3">Dukungan</h4><ul class="space-y-2"><li><a href="#" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Bantuan</a></li><li><a href="#" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Kebijakan Privasi</a></li><li><a href="#" class="text-sm text-gray-500 hover:text-sky-600 transition-colors">Syarat &amp; Ketentuan</a></li></ul></div></div><div class="border-t border-gray-100 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"><p class="text-xs text-gray-400">© 2026 C-Commerce. All rights reserved.</p><div class="flex gap-4"><a href="#" class="w-8 h-8 bg-gray-100 hover:bg-sky-100 rounded-full flex items-center justify-center transition-colors"><svg class="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg></a><a href="#" class="w-8 h-8 bg-gray-100 hover:bg-sky-100 rounded-full flex items-center justify-center transition-colors"><svg class="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.087-.791-.167-2.005.035-2.868.182-.78 1.172-4.971 1.172-4.971s-.299-.599-.299-1.484c0-1.391.806-2.429 1.81-2.429.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.329-.236.996.499 1.807 1.481 1.807 1.777 0 3.143-1.874 3.143-4.579 0-2.394-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.78.744 2.282a.3.3 0 01.069.288c-.076.316-.245.996-.279 1.135-.044.183-.145.222-.334.134-1.249-.582-2.03-2.408-2.03-3.874 0-3.154 2.292-6.052 6.609-6.052 3.469 0 6.165 2.473 6.165 5.778 0 3.447-2.173 6.222-5.19 6.222-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.447 2.96.447 5.523 0 10-4.477 10-10S17.523 2 12 2z"></path></svg></a></div></div></div></footer></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default--G1GGxeG.mjs.map
