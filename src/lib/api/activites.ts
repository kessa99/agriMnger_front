import apiClient from './client'
import {
  Activite,
  ActiviteCreatePayload,
  ActiviteUpdatePayload,
  Tache,
  TacheCreatePayload,
  TacheUpdatePayload,
} from '@/types/activite'
import { ActiviteStatut } from '@/types/api'

const base = (exploitationId: string) => `/exploitations/${exploitationId}/activites`

export async function getActivites(
  exploitationId: string,
  params?: {
    culture_id?: string
    statut?: ActiviteStatut
    responsable_id?: string
    skip?: number
    limit?: number
  }
): Promise<Activite[]> {
  const { data } = await apiClient.get<Activite[]>(base(exploitationId), { params })
  return data
}

export async function getActivite(
  exploitationId: string,
  activiteId: string
): Promise<Activite> {
  const { data } = await apiClient.get<Activite>(
    `${base(exploitationId)}/${activiteId}`
  )
  return data
}

export async function createActivite(
  exploitationId: string,
  payload: ActiviteCreatePayload
): Promise<Activite> {
  const { data } = await apiClient.post<Activite>(base(exploitationId), payload)
  return data
}

export async function updateActivite(
  exploitationId: string,
  activiteId: string,
  payload: ActiviteUpdatePayload
): Promise<Activite> {
  const { data } = await apiClient.patch<Activite>(
    `${base(exploitationId)}/${activiteId}`,
    payload
  )
  return data
}

export async function deleteActivite(
  exploitationId: string,
  activiteId: string
): Promise<void> {
  await apiClient.delete(`${base(exploitationId)}/${activiteId}`)
}

// ── Tâches ────────────────────────────────────────────────────────────────────

export async function createTache(
  exploitationId: string,
  activiteId: string,
  payload: TacheCreatePayload
): Promise<Tache> {
  const { data } = await apiClient.post<Tache>(
    `${base(exploitationId)}/${activiteId}/taches`,
    payload
  )
  return data
}

export async function updateTache(
  exploitationId: string,
  activiteId: string,
  tacheId: string,
  payload: TacheUpdatePayload
): Promise<Tache> {
  const { data } = await apiClient.patch<Tache>(
    `${base(exploitationId)}/${activiteId}/taches/${tacheId}`,
    payload
  )
  return data
}

export async function deleteTache(
  exploitationId: string,
  activiteId: string,
  tacheId: string
): Promise<void> {
  await apiClient.delete(
    `${base(exploitationId)}/${activiteId}/taches/${tacheId}`
  )
}
