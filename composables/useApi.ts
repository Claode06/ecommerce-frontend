export const useApi = () => {
  const config = useRuntimeConfig()
  const authStore = useAuthStore()

  const headers = () => {
    const h: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    }
    if (authStore.token) {
      h['Authorization'] = `Bearer ${authStore.token}`
    }
    return h
  }

  const request = async <T>(method: string, path: string, body?: any): Promise<T> => {
    const url = `${config.public.apiBaseUrl}${path}`
    const options: RequestInit = { method, headers: headers() }
    if (body && method !== 'GET') {
      options.body = JSON.stringify(body)
    }
    const res = await fetch(url, options)
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: res.statusText }))
      throw new Error(error.message || `HTTP ${res.status}`)
    }
    return res.json() as Promise<T>
  }

  const upload = async <T>(path: string, formData: FormData): Promise<T> => {
    const url = `${config.public.apiBaseUrl}${path}`
    const h: Record<string, string> = { 'Accept': 'application/json' }
    if (authStore.token) {
      h['Authorization'] = `Bearer ${authStore.token}`
    }
    const res = await fetch(url, { method: 'POST', headers: h, body: formData })
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: res.statusText }))
      throw new Error(error.message || `HTTP ${res.status}`)
    }
    return res.json() as Promise<T>
  }

  return {
    get: <T>(path: string) => request<T>('GET', path),
    post: <T>(path: string, body?: any) => request<T>('POST', path, body),
    put: <T>(path: string, body?: any) => request<T>('PUT', path, body),
    del: <T>(path: string) => request<T>('DELETE', path),
    upload: <T>(path: string, formData: FormData) => upload<T>(path, formData),
  }
}
