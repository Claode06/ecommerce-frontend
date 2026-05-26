import { defineStore } from 'pinia';

const useAuthStore = defineStore("auth", {
  state: () => ({
    token: null,
    user: null
  }),
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  actions: {
    setToken(token) {
      this.token = token;
    },
    setUser(user) {
      this.user = user;
    },
    loadFromStorage() {
    },
    logout() {
      this.token = null;
      this.user = null;
    }
  }
});

export { useAuthStore as u };
//# sourceMappingURL=auth-04a_Nv3R.mjs.map
