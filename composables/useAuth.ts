export const useAuth = () => {
  const api = useApi()
  const authStore = useAuthStore()

  const login = async (email: string, password: string) => {
    const data = await api.post<{ user: any; token: string }>('/login', { email, password })
    authStore.setToken(data.token)
    authStore.setUser(data.user)
    if (process.client) {
      localStorage.setItem('auth_user', JSON.stringify(data.user))
    }
    return data
  }

  const register = async (name: string, email: string, phone: string, password: string, passwordConfirmation: string) => {
    const data = await api.post<{ user: any; token: string }>('/register', {
      name, email, phone, password, password_confirmation: passwordConfirmation,
    })
    authStore.setToken(data.token)
    authStore.setUser(data.user)
    if (process.client) {
      localStorage.setItem('auth_user', JSON.stringify(data.user))
    }
    return data
  }

  const logout = async () => {
    try { await api.post('/logout') } catch { /* ignore */ }
    authStore.logout()
  }

  const fetchProfile = async () => {
    const data = await api.get<{ data: any }>('/profile')
    authStore.setUser(data.data)
    return data.data
  }

  return { login, register, logout, fetchProfile }
}
