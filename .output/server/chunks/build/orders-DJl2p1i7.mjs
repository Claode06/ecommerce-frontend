import { _ as __nuxt_component_0 } from './nuxt-link-CD4F2jr6.mjs';
import { ref, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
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
  __name: "orders",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const orders = ref([]);
    const loading = ref(true);
    function formatPrice(p) {
      return new Intl.NumberFormat("id-ID").format(p);
    }
    function statusColor(s) {
      return ["text-yellow-600", "text-blue-600", "text-sky-600", "text-purple-600", "text-green-600", "text-red-600"][s - 1] || "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 class="text-2xl font-bold mb-6">Pesanan Saya</h1>`);
      if (unref(loading)) {
        _push(`<div class="text-center py-12 text-gray-500">Memuat pesanan...</div>`);
      } else if (!unref(orders).length) {
        _push(`<div class="text-center py-12"><p class="text-gray-500">Belum ada pesanan</p></div>`);
      } else {
        _push(`<div class="space-y-4"><!--[-->`);
        ssrRenderList(unref(orders), (order) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: order.id,
            to: `/orders/${order.id}`,
            class: "block border rounded-lg p-4 hover:shadow transition"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="flex justify-between items-start"${_scopeId}><div${_scopeId}><p class="font-semibold text-sm"${_scopeId}>${ssrInterpolate(order.order_number)}</p><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(new Date(order.created_at).toLocaleDateString("id-ID"))}</p><p class="${ssrRenderClass([statusColor(order.status), "text-xs mt-1"])}"${_scopeId}>${ssrInterpolate(order.status_label)}</p></div><div class="text-right"${_scopeId}><p class="font-bold"${_scopeId}>Rp ${ssrInterpolate(formatPrice(order.total))}</p><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(order.items?.length)} item</p></div></div>`);
              } else {
                return [
                  createVNode("div", { class: "flex justify-between items-start" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "font-semibold text-sm" }, toDisplayString(order.order_number), 1),
                      createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(new Date(order.created_at).toLocaleDateString("id-ID")), 1),
                      createVNode("p", {
                        class: ["text-xs mt-1", statusColor(order.status)]
                      }, toDisplayString(order.status_label), 3)
                    ]),
                    createVNode("div", { class: "text-right" }, [
                      createVNode("p", { class: "font-bold" }, "Rp " + toDisplayString(formatPrice(order.total)), 1),
                      createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(order.items?.length) + " item", 1)
                    ])
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/orders.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=orders-DJl2p1i7.mjs.map
