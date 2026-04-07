'use client'

import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import * as authApi from '@/lib/api/auth'
import { LoginPayload, RegisterPayload } from '@/types/auth'

function setAuthCookie(role: string) {
  document.cookie = `auth_session=1; path=/; SameSite=Lax`
  document.cookie = `auth_role=${role}; path=/; SameSite=Lax`
}

function clearAuthCookies() {
  document.cookie = 'auth_session=; path=/; max-age=0'
  document.cookie = 'auth_role=; path=/; max-age=0'
}

export function useAuth() {
  const { user, isAuthenticated, setUser, clearAuth } = useAuthStore()
  const router = useRouter()

  async function login(payload: LoginPayload) {
    const data = await authApi.login(payload)

    localStorage.setItem('access_token', data.access_token)
    localStorage.setItem('refresh_token', data.refresh_token)

    const me = await authApi.getMe(data.access_token)
    setUser(me)
    setAuthCookie(me.role)

    if (me.role === 'SUPERADMIN') {
      router.push('/admin')
    } else {
      router.push(`/exploitations/${me.exploitation_id}`)
    }
  }

  async function register(payload: RegisterPayload) {
    const data = await authApi.register(payload)
    localStorage.setItem('access_token', data.tokens.access_token)
    localStorage.setItem('refresh_token', data.tokens.refresh_token)
    setUser(data.user)
    setAuthCookie(data.user.role)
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
    clearAuthCookies()
    router.push('/login')
  }

  return { user, isAuthenticated, login, register, logout }
}
