import apiClient from './client'
import {
  Culture,
  CultureCreatePayload,
  CultureUpdatePayload,
  CultureListParams,
} from '@/types/culture'

const base = (exploitationId: string) => `/exploitations/${exploitationId}/cultures`

export async function getCultures(
  exploitationId: string,
  params?: CultureListParams
): Promise<Culture[]> {
  const { data } = await apiClient.get<Culture[]>(base(exploitationId), { params })
  return data
}

export async function getCulture(
  exploitationId: string,
  cultureId: string
): Promise<Culture> {
  const { data } = await apiClient.get<Culture>(`${base(exploitationId)}/${cultureId}`)
  return data
}

export async function createCulture(
  exploitationId: string,
  payload: CultureCreatePayload
): Promise<Culture> {
  const { data } = await apiClient.post<Culture>(base(exploitationId), payload)
  return data
}

export async function updateCulture(
  exploitationId: string,
  cultureId: string,
  payload: CultureUpdatePayload
): Promise<Culture> {
  const { data } = await apiClient.patch<Culture>(
    `${base(exploitationId)}/${cultureId}`,
    payload
  )
  return data
}

export async function deleteCulture(
  exploitationId: string,
  cultureId: string
): Promise<void> {
  await apiClient.delete(`${base(exploitationId)}/${cultureId}`)
}
