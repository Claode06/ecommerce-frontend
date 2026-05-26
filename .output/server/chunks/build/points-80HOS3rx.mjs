import { ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { u as useApi } from './useApi-CXp9YT-I.mjs';
import './server.mjs';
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
  __name: "points",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const balance = ref(0);
    const transactions = ref([]);
    const loading = ref(true);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-2xl mx-auto" }, _attrs))}><h1 class="text-2xl font-bold mb-6">Poin Reward</h1><div class="border rounded-lg p-6 mb-6 text-center"><p class="text-gray-500 text-sm">Saldo Poin</p><p class="text-4xl font-bold">${ssrInterpolate(unref(balance))}</p></div>`);
      if (unref(loading)) {
        _push(`<div class="text-center py-6 text-gray-500">Memuat...</div>`);
      } else if (!unref(transactions).length) {
        _push(`<div class="text-center py-6 text-gray-500"> Belum ada transaksi poin. </div>`);
      } else {
        _push(`<div class="space-y-3"><!--[-->`);
        ssrRenderList(unref(transactions), (t) => {
          _push(`<div class="border rounded-lg p-4 flex justify-between"><div><p class="text-sm font-medium">${ssrInterpolate(t.type_label)}</p><p class="text-xs text-gray-500">${ssrInterpolate(t.description)}</p><p class="text-xs text-gray-400">${ssrInterpolate(new Date(t.created_at).toLocaleDateString("id-ID"))}</p></div><div class="text-right"><p class="${ssrRenderClass([t.type === 1 ? "text-green-600" : "text-red-600", "font-bold"])}">${ssrInterpolate(t.type === 1 ? "+" : "-")}${ssrInterpolate(t.amount)}</p></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/points.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=points-80HOS3rx.mjs.map
