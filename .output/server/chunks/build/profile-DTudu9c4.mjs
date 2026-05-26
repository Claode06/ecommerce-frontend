import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, reactive, mergeProps, unref, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { u as useApi } from './useApi-CXp9YT-I.mjs';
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
import './auth-04a_Nv3R.mjs';

const _sfc_main = {
  __name: "profile",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    useAuth();
    const profile = ref(null);
    const error = ref("");
    const success = ref("");
    const form = reactive({ name: "", email: "", phone: "" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-2xl mx-auto" }, _attrs))}><h1 class="text-2xl font-bold mb-6">Profil Saya</h1><div class="border rounded-lg p-6 mb-6"><div class="grid grid-cols-2 gap-4"><div><label class="block text-sm font-medium mb-1">Nama</label><input${ssrRenderAttr("value", unref(form).name)} class="w-full border rounded px-3 py-2"></div><div><label class="block text-sm font-medium mb-1">Email</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="w-full border rounded px-3 py-2"></div><div><label class="block text-sm font-medium mb-1">Telepon</label><input${ssrRenderAttr("value", unref(form).phone)} class="w-full border rounded px-3 py-2"></div><div><label class="block text-sm font-medium mb-1">Saldo Poin</label><input${ssrRenderAttr("value", unref(profile)?.balance)} disabled class="w-full border rounded px-3 py-2 bg-slate-50"></div></div>`);
      if (unref(error)) {
        _push(`<p class="text-red-600 text-sm mt-3">${ssrInterpolate(unref(error))}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(success)) {
        _push(`<p class="text-green-600 text-sm mt-3">${ssrInterpolate(unref(success))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button class="bg-gray-900 text-white px-6 py-2 rounded text-sm hover:bg-gray-800 mt-4"> Simpan </button></div><div class="flex gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "flex-1 text-center border rounded-lg p-4 hover:shadow transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="font-semibold"${_scopeId}>Pesanan Saya</p>`);
          } else {
            return [
              createVNode("p", { class: "font-semibold" }, "Pesanan Saya")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/points",
        class: "flex-1 text-center border rounded-lg p-4 hover:shadow transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="font-semibold"${_scopeId}>Poin Reward</p>`);
          } else {
            return [
              createVNode("p", { class: "font-semibold" }, "Poin Reward")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/profile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=profile-DTudu9c4.mjs.map
