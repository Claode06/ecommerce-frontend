import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    setToken(token) {
      this.token = token
      if (process.client) {
        localStorage.setItem('auth_token', token)
      }
    },
    setUser(user) {
      this.user = user
    },
    loadFromStorage() {
      if (process.client) {
        this.token = localStorage.getItem('auth_token')
        const stored = localStorage.getItem('auth_user')
        if (stored) {
          try { this.user = JSON.parse(stored) } catch { this.user = null }
        }
      }
    },
    logout() {
      this.token = null
      this.user = null
      if (process.client) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
      }
    },
  },
})
