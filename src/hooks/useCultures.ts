'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '@/lib/api/cultures'
import { CultureCreatePayload, CultureListParams, CultureUpdatePayload } from '@/types/culture'

export function useCultures(exploitationId: string, params?: CultureListParams) {
  return useQuery({
    queryKey: ['cultures', exploitationId, params],
    queryFn: () => api.getCultures(exploitationId, params),
    enabled: !!exploitationId,
  })
}

export function useCulture(exploitationId: string, cultureId: string) {
  return useQuery({
    queryKey: ['culture', exploitationId, cultureId],
    queryFn: () => api.getCulture(exploitationId, cultureId),
    enabled: !!exploitationId && !!cultureId,
  })
}

export function useCreateCulture(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CultureCreatePayload) => api.createCulture(exploitationId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cultures', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useUpdateCulture(exploitationId: string, cultureId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CultureUpdatePayload) =>
      api.updateCulture(exploitationId, cultureId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cultures', exploitationId] })
      qc.invalidateQueries({ queryKey: ['culture', exploitationId, cultureId] })
    },
  })
}

export function useDeleteCulture(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (cultureId: string) => api.deleteCulture(exploitationId, cultureId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cultures', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}
