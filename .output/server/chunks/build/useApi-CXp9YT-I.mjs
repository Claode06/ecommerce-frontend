import { g as useRuntimeConfig } from './server.mjs';
import { u as useAuthStore } from './auth-04a_Nv3R.mjs';

const useApi = () => {
  const config = useRuntimeConfig();
  const authStore = useAuthStore();
  const headers = () => {
    const h = {
      "Content-Type": "application/json",
      "Accept": "application/json"
    };
    if (authStore.token) {
      h["Authorization"] = `Bearer ${authStore.token}`;
    }
    return h;
  };
  const request = async (method, path, body) => {
    const url = `${config.public.apiBaseUrl}${path}`;
    const options = { method, headers: headers() };
    if (body && method !== "GET") {
      options.body = JSON.stringify(body);
    }
    const res = await fetch(url, options);
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: res.statusText }));
      throw new Error(error.message || `HTTP ${res.status}`);
    }
    return res.json();
  };
  const upload = async (path, formData) => {
    const url = `${config.public.apiBaseUrl}${path}`;
    const h = { "Accept": "application/json" };
    if (authStore.token) {
      h["Authorization"] = `Bearer ${authStore.token}`;
    }
    const res = await fetch(url, { method: "POST", headers: h, body: formData });
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: res.statusText }));
      throw new Error(error.message || `HTTP ${res.status}`);
    }
    return res.json();
  };
  return {
    get: (path) => request("GET", path),
    post: (path, body) => request("POST", path, body),
    put: (path, body) => request("PUT", path, body),
    del: (path) => request("DELETE", path),
    upload: (path, formData) => upload(path, formData)
  };
};

export { useApi as u };
//# sourceMappingURL=useApi-CXp9YT-I.mjs.map
