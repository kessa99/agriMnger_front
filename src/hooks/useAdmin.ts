'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '@/lib/api/admin'
import { AdminListParams } from '@/types/admin'
import { PlanCode, AbonnementStatut } from '@/types/api'

export function useAdminDashboard() {
  return useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: api.getAdminDashboard,
  })
}

export function useAdminMonitoring() {
  return useQuery({
    queryKey: ['admin-monitoring'],
    queryFn: api.getAdminMonitoring,
    refetchInterval: 60_000,
  })
}

export function useAdminExploitations(params?: AdminListParams) {
  return useQuery({
    queryKey: ['admin-exploitations', params],
    queryFn: () => api.getAdminExploitations(params),
  })
}

export function useAdminUsers(params?: AdminListParams) {
  return useQuery({
    queryKey: ['admin-users', params],
    queryFn: () => api.getAdminUsers(params),
  })
}

export function useAdminPlans() {
  return useQuery({
    queryKey: ['admin-plans'],
    queryFn: api.getAdminPlans,
  })
}

export function useAdminAbonnements(params?: AdminListParams) {
  return useQuery({
    queryKey: ['admin-abonnements', params],
    queryFn: () => api.getAdminAbonnements(params),
  })
}

export function useChangeExploitationPlan() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({
      exploitationId,
      payload,
    }: {
      exploitationId: string
      payload: { plan_code: PlanCode; date_fin?: string | null }
    }) => api.changeExploitationPlan(exploitationId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-exploitations'] })
      qc.invalidateQueries({ queryKey: ['admin-abonnements'] })
    },
  })
}

export function useUpdateAdminUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({
      userId,
      payload,
    }: {
      userId: string
      payload: { nom?: string; prenom?: string; email?: string; actif?: boolean }
    }) => api.updateAdminUser(userId, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }),
  })
}

export function useResetUserPassword() {
  return useMutation({
    mutationFn: ({ userId, password }: { userId: string; password: string }) =>
      api.resetUserPassword(userId, password),
  })
}

export function useUpdateAdminAbonnement() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({
      abonnementId,
      payload,
    }: {
      abonnementId: string
      payload: { statut?: AbonnementStatut; date_fin?: string | null }
    }) => api.updateAdminAbonnement(abonnementId, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-abonnements'] }),
  })
}
