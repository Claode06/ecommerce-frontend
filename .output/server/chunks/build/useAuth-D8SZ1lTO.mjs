import { u as useApi } from './useApi-CXp9YT-I.mjs';
import { u as useAuthStore } from './auth-04a_Nv3R.mjs';

const useAuth = () => {
  const api = useApi();
  const authStore = useAuthStore();
  const login = async (email, password) => {
    const data = await api.post("/login", { email, password });
    authStore.setToken(data.token);
    authStore.setUser(data.user);
    return data;
  };
  const register = async (name, email, phone, password, passwordConfirmation) => {
    const data = await api.post("/register", {
      name,
      email,
      phone,
      password,
      password_confirmation: passwordConfirmation
    });
    authStore.setToken(data.token);
    authStore.setUser(data.user);
    return data;
  };
  const logout = async () => {
    try {
      await api.post("/logout");
    } catch {
    }
    authStore.logout();
  };
  const fetchProfile = async () => {
    const data = await api.get("/profile");
    authStore.setUser(data.data);
    return data.data;
  };
  return { login, register, logout, fetchProfile };
};

export { useAuth as u };
//# sourceMappingURL=useAuth-D8SZ1lTO.mjs.map
