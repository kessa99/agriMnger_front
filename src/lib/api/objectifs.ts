import apiClient from './client'
import { Objectif, ObjectifCreatePayload, ObjectifUpdatePayload } from '@/types/objectif'

const base = (exploitationId: string) => `/exploitations/${exploitationId}/objectifs`

export async function getObjectifs(
  exploitationId: string,
  params?: { culture_id?: string; skip?: number; limit?: number }
): Promise<Objectif[]> {
  const { data } = await apiClient.get<Objectif[]>(base(exploitationId), { params })
  return data
}

export async function getObjectif(
  exploitationId: string,
  objectifId: string
): Promise<Objectif> {
  const { data } = await apiClient.get<Objectif>(`${base(exploitationId)}/${objectifId}`)
  return data
}

export async function createObjectif(
  exploitationId: string,
  payload: ObjectifCreatePayload
): Promise<Objectif> {
  const { data } = await apiClient.post<Objectif>(base(exploitationId), payload)
  return data
}

export async function updateObjectif(
  exploitationId: string,
  objectifId: string,
  payload: ObjectifUpdatePayload
): Promise<Objectif> {
  const { data } = await apiClient.patch<Objectif>(
    `${base(exploitationId)}/${objectifId}`,
    payload
  )
  return data
}

export async function deleteObjectif(
  exploitationId: string,
  objectifId: string
): Promise<void> {
  await apiClient.delete(`${base(exploitationId)}/${objectifId}`)
}
