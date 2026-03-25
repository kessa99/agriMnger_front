import apiClient from './client'
import { Surface, SurfaceCreatePayload, SurfaceUpdatePayload } from '@/types/surface'

const base = (exploitationId: string) => `/exploitations/${exploitationId}/surfaces`

export async function getSurfaces(
  exploitationId: string,
  params?: { culture_id?: string; skip?: number; limit?: number }
): Promise<Surface[]> {
  const { data } = await apiClient.get<Surface[]>(base(exploitationId), { params })
  return data
}

export async function getSurface(exploitationId: string, surfaceId: string): Promise<Surface> {
  const { data } = await apiClient.get<Surface>(`${base(exploitationId)}/${surfaceId}`)
  return data
}

export async function createSurface(
  exploitationId: string,
  payload: SurfaceCreatePayload
): Promise<Surface> {
  const { data } = await apiClient.post<Surface>(base(exploitationId), payload)
  return data
}

export async function updateSurface(
  exploitationId: string,
  surfaceId: string,
  payload: SurfaceUpdatePayload
): Promise<Surface> {
  const { data } = await apiClient.patch<Surface>(
    `${base(exploitationId)}/${surfaceId}`,
    payload
  )
  return data
}

export async function deleteSurface(
  exploitationId: string,
  surfaceId: string
): Promise<void> {
  await apiClient.delete(`${base(exploitationId)}/${surfaceId}`)
}
