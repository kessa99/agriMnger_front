import { UserRole } from './api'

export interface User {
  id: string
  nom: string
  prenom: string
  email: string
  role: UserRole
  exploitation_id: string | null
  actif: boolean
  created_at: string
}

export interface Tokens {
  access_token: string
  refresh_token: string
  token_type: string
}

export interface RegisterPayload {
  exploitation_nom: string
  exploitation_localisation: string
  superficie_totale: number
  nom: string
  prenom: string
  email: string
  password: string
}

export interface RegisterResponse {
  user: User
  tokens: Tokens
}

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse extends Tokens {
  user: User
}

export interface RefreshResponse extends Tokens {}
