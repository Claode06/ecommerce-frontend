import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent } from 'vue/server-renderer';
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
import './auth-04a_Nv3R.mjs';

const _sfc_main = {
  __name: "register",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    const name = ref("");
    const email = ref("");
    const phone = ref("");
    const password = ref("");
    const passwordConfirmation = ref("");
    const error = ref("");
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-md mx-auto py-12" }, _attrs))}><h1 class="text-2xl font-bold text-center mb-6">Daftar Akun</h1><form class="space-y-4"><div><label class="block text-sm font-medium mb-1">Nama</label><input${ssrRenderAttr("value", unref(name))} type="text" class="w-full border rounded px-3 py-2" required></div><div><label class="block text-sm font-medium mb-1">Email</label><input${ssrRenderAttr("value", unref(email))} type="email" class="w-full border rounded px-3 py-2" required></div><div><label class="block text-sm font-medium mb-1">Telepon</label><input${ssrRenderAttr("value", unref(phone))} type="tel" class="w-full border rounded px-3 py-2" required></div><div><label class="block text-sm font-medium mb-1">Password</label><input${ssrRenderAttr("value", unref(password))} type="password" class="w-full border rounded px-3 py-2" required minlength="8"></div><div><label class="block text-sm font-medium mb-1">Konfirmasi Password</label><input${ssrRenderAttr("value", unref(passwordConfirmation))} type="password" class="w-full border rounded px-3 py-2" required></div>`);
      if (unref(error)) {
        _push(`<p class="text-red-600 text-sm">${ssrInterpolate(unref(error))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="submit" class="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-800"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? "Memproses..." : "Daftar")}</button><p class="text-sm text-center text-gray-600"> Sudah punya akun? `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "text-blue-600 hover:underline"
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
      _push(`</p></form></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=register-CQDaXO0T.mjs.map
