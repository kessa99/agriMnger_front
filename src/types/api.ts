export interface ApiError {
  detail: string | ValidationError[]
  code?: string
  ressource?: string
  limite?: number
  actuel?: number
  plan_code?: string
}

export interface ValidationError {
  type: string
  loc: (string | number)[]
  msg: string
  input: unknown
}

export interface PlanLimitError extends ApiError {
  code: 'PLAN_LIMIT_REACHED'
  ressource: string
  limite: number
  actuel: number
  plan_code: string
}

export type UserRole = 'SUPERADMIN' | 'GESTIONNAIRE'
export type CultureStatut = 'PLANIFIE' | 'EN_COURS' | 'TERMINE' | 'ABANDONNE'
export type ActiviteStatut = 'PLANIFIE' | 'EN_COURS' | 'TERMINE'
export type TransactionType = 'DEPENSE' | 'ENTREE' | 'RECETTE'
export type AbonnementStatut = 'ACTIF' | 'EXPIRE' | 'SUSPENDU' | 'ANNULE'
export type PlanCode = 'FREE' | 'PRO' | 'ENTERPRISE'
