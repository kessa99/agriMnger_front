import apiClient from './client'
import {
  AdminDashboard,
  AdminMonitoring,
  AdminExploitation,
  AdminUser,
  AdminPlan,
  AdminAbonnement,
  AdminListParams,
} from '@/types/admin'
import { PlanCode, AbonnementStatut } from '@/types/api'

// ── Dashboard & Monitoring ────────────────────────────────────────────────────

export async function getAdminDashboard(): Promise<AdminDashboard> {
  const { data } = await apiClient.get<AdminDashboard>('/admin/dashboard')
  return data
}

export async function getAdminMonitoring(): Promise<AdminMonitoring> {
  const { data } = await apiClient.get<AdminMonitoring>('/admin/monitoring')
  return data
}

// ── Exploitations ─────────────────────────────────────────────────────────────

export async function getAdminExploitations(
  params?: AdminListParams
): Promise<AdminExploitation[]> {
  const { data } = await apiClient.get<AdminExploitation[]>('/admin/exploitations', {
    params,
  })
  return data
}

export async function getAdminExploitation(id: string): Promise<AdminExploitation> {
  const { data } = await apiClient.get<AdminExploitation>(`/admin/exploitations/${id}`)
  return data
}

export async function updateAdminExploitation(
  id: string,
  payload: { nom?: string; localisation?: string; actif?: boolean }
): Promise<AdminExploitation> {
  const { data } = await apiClient.patch<AdminExploitation>(
    `/admin/exploitations/${id}`,
    payload
  )
  return data
}

export async function changeExploitationPlan(
  exploitationId: string,
  payload: { plan_code: PlanCode; date_fin?: string | null }
): Promise<AdminAbonnement> {
  const { data } = await apiClient.post<AdminAbonnement>(
    `/admin/exploitations/${exploitationId}/plan`,
    payload
  )
  return data
}

// ── Utilisateurs ──────────────────────────────────────────────────────────────

export async function getAdminUsers(params?: AdminListParams): Promise<AdminUser[]> {
  const { data } = await apiClient.get<AdminUser[]>('/admin/users', { params })
  return data
}

export async function getAdminUser(userId: string): Promise<AdminUser> {
  const { data } = await apiClient.get<AdminUser>(`/admin/users/${userId}`)
  return data
}

export async function updateAdminUser(
  userId: string,
  payload: { nom?: string; prenom?: string; email?: string; actif?: boolean }
): Promise<AdminUser> {
  const { data } = await apiClient.patch<AdminUser>(`/admin/users/${userId}`, payload)
  return data
}

export async function resetUserPassword(
  userId: string,
  newPassword: string
): Promise<{ message: string }> {
  const { data } = await apiClient.post<{ message: string }>(
    `/admin/users/${userId}/reset-password`,
    { new_password: newPassword }
  )
  return data
}

// ── Plans ─────────────────────────────────────────────────────────────────────

export async function getAdminPlans(): Promise<AdminPlan[]> {
  const { data } = await apiClient.get<AdminPlan[]>('/admin/plans')
  return data
}

export async function updateAdminPlan(
  planId: string,
  payload: Partial<AdminPlan>
): Promise<AdminPlan> {
  const { data } = await apiClient.patch<AdminPlan>(`/admin/plans/${planId}`, payload)
  return data
}

// ── Abonnements ───────────────────────────────────────────────────────────────

export async function getAdminAbonnements(
  params?: AdminListParams
): Promise<AdminAbonnement[]> {
  const { data } = await apiClient.get<AdminAbonnement[]>('/admin/abonnements', { params })
  return data
}

export async function updateAdminAbonnement(
  abonnementId: string,
  payload: { statut?: AbonnementStatut; date_fin?: string | null }
): Promise<AdminAbonnement> {
  const { data } = await apiClient.patch<AdminAbonnement>(
    `/admin/abonnements/${abonnementId}`,
    payload
  )
  return data
}
