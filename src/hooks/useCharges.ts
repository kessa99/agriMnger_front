'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '@/lib/api/charges'
import { ChargeCreatePayload, ChargeUpdatePayload } from '@/types/charge'

export function useCharges(
  exploitationId: string,
  params?: { culture_id?: string; skip?: number; limit?: number }
) {
  return useQuery({
    queryKey: ['charges', exploitationId, params],
    queryFn: () => api.getCharges(exploitationId, params),
    enabled: !!exploitationId,
  })
}

export function useCreateCharge(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: ChargeCreatePayload) => api.createCharge(exploitationId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['charges', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useUpdateCharge(exploitationId: string, chargeId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: ChargeUpdatePayload) =>
      api.updateCharge(exploitationId, chargeId, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['charges', exploitationId] }),
  })
}

export function useDeleteCharge(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (chargeId: string) => api.deleteCharge(exploitationId, chargeId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['charges', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}
