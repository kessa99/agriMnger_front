'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '@/lib/api/objectifs'
import { ObjectifCreatePayload, ObjectifUpdatePayload } from '@/types/objectif'

export function useObjectifs(
  exploitationId: string,
  params?: { culture_id?: string; skip?: number; limit?: number }
) {
  return useQuery({
    queryKey: ['objectifs', exploitationId, params],
    queryFn: () => api.getObjectifs(exploitationId, params),
    enabled: !!exploitationId,
  })
}

export function useCreateObjectif(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: ObjectifCreatePayload) =>
      api.createObjectif(exploitationId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['objectifs', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useUpdateObjectif(exploitationId: string, objectifId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: ObjectifUpdatePayload) =>
      api.updateObjectif(exploitationId, objectifId, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['objectifs', exploitationId] }),
  })
}

export function useDeleteObjectif(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (objectifId: string) => api.deleteObjectif(exploitationId, objectifId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['objectifs', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}
