'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '@/lib/api/surfaces'
import { SurfaceCreatePayload, SurfaceUpdatePayload } from '@/types/surface'

export function useSurfaces(
  exploitationId: string,
  params?: { culture_id?: string; skip?: number; limit?: number }
) {
  return useQuery({
    queryKey: ['surfaces', exploitationId, params],
    queryFn: () => api.getSurfaces(exploitationId, params),
    enabled: !!exploitationId,
  })
}

export function useCreateSurface(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: SurfaceCreatePayload) =>
      api.createSurface(exploitationId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['surfaces', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useUpdateSurface(exploitationId: string, surfaceId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: SurfaceUpdatePayload) =>
      api.updateSurface(exploitationId, surfaceId, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['surfaces', exploitationId] }),
  })
}

export function useDeleteSurface(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (surfaceId: string) => api.deleteSurface(exploitationId, surfaceId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['surfaces', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}
