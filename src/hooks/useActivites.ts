'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '@/lib/api/activites'
import {
  ActiviteCreatePayload,
  ActiviteUpdatePayload,
  TacheCreatePayload,
  TacheUpdatePayload,
} from '@/types/activite'
import { ActiviteStatut } from '@/types/api'

export function useActivites(
  exploitationId: string,
  params?: {
    culture_id?: string
    statut?: ActiviteStatut
    responsable_id?: string
  }
) {
  return useQuery({
    queryKey: ['activites', exploitationId, params],
    queryFn: () => api.getActivites(exploitationId, params),
    enabled: !!exploitationId,
  })
}

export function useActivite(exploitationId: string, activiteId: string) {
  return useQuery({
    queryKey: ['activite', exploitationId, activiteId],
    queryFn: () => api.getActivite(exploitationId, activiteId),
    enabled: !!exploitationId && !!activiteId,
  })
}

export function useCreateActivite(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: ActiviteCreatePayload) =>
      api.createActivite(exploitationId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['activites', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useUpdateActivite(exploitationId: string, activiteId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: ActiviteUpdatePayload) =>
      api.updateActivite(exploitationId, activiteId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['activites', exploitationId] })
      qc.invalidateQueries({ queryKey: ['activite', exploitationId, activiteId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useDeleteActivite(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (activiteId: string) => api.deleteActivite(exploitationId, activiteId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['activites', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useCreateTache(exploitationId: string, activiteId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: TacheCreatePayload) =>
      api.createTache(exploitationId, activiteId, payload),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['activite', exploitationId, activiteId] }),
  })
}

export function useUpdateTache(exploitationId: string, activiteId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ tacheId, payload }: { tacheId: string; payload: TacheUpdatePayload }) =>
      api.updateTache(exploitationId, activiteId, tacheId, payload),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['activite', exploitationId, activiteId] }),
  })
}

export function useDeleteTache(exploitationId: string, activiteId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (tacheId: string) =>
      api.deleteTache(exploitationId, activiteId, tacheId),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['activite', exploitationId, activiteId] }),
  })
}
