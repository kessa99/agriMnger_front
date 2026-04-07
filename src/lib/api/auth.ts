import axios from 'axios'
import {
  User,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  RefreshResponse,
} from '@/types/auth'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

// Auth calls utilisent axios brut (pas l'intercepteur) pour éviter les boucles
const authAxios = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export async function register(payload: RegisterPayload): Promise<RegisterResponse> {
  const { data } = await authAxios.post<RegisterResponse>('/auth/register', payload)
  return data
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await authAxios.post<LoginResponse>('/auth/login', payload)
  return data
}

export async function getMe(accessToken: string): Promise<User> {
  const { data } = await authAxios.get<User>('/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  return data
}

export async function refresh(refreshToken: string): Promise<RefreshResponse> {
  const { data } = await authAxios.post<RefreshResponse>('/auth/refresh', {
    refresh_token: refreshToken,
  })
  return data
}

export async function logout(accessToken: string, refreshToken: string): Promise<void> {
  await authAxios.post(
    '/auth/logout',
    { refresh_token: refreshToken },
    { headers: { Authorization: `Bearer ${accessToken}` } }
  )
}
