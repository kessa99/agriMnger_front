'use client'

import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { useUiStore } from '@/store/uiStore'
import * as authApi from '@/lib/api/auth'
import { LoginPayload, RegisterPayload } from '@/types/auth'
import { getErrorMessage } from '@/lib/utils'

export function useAuth() {
  const { user, isAuthenticated, setUser, clearAuth } = useAuthStore()
  const { addToast } = useUiStore()
  const router = useRouter()

  async function login(payload: LoginPayload) {
    const data = await authApi.login(payload)
    localStorage.setItem('access_token', data.access_token)
    localStorage.setItem('refresh_token', data.refresh_token)
    setUser(data.user)
    router.push(`/exploitations/${data.user.exploitation_id}`)
  }

  async function register(payload: RegisterPayload) {
    const data = await authApi.register(payload)
    localStorage.setItem('access_token', data.tokens.access_token)
    localStorage.setItem('refresh_token', data.tokens.refresh_token)
    setUser(data.user)
    router.push(`/exploitations/${data.user.exploitation_id}`)
  }

  async function logout() {
    try {
      const accessToken = localStorage.getItem('access_token') ?? ''
      const refreshToken = localStorage.getItem('refresh_token') ?? ''
      await authApi.logout(accessToken, refreshToken)
    } catch {
      // Silencieux — on déconnecte quand même
    }
    clearAuth()
    router.push('/login')
  }

  return { user, isAuthenticated, login, register, logout }
}
