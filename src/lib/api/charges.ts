import apiClient from './client'
import { Charge, ChargeCreatePayload, ChargeUpdatePayload } from '@/types/charge'

const base = (exploitationId: string) => `/exploitations/${exploitationId}/charges`

export async function getCharges(
  exploitationId: string,
  params?: { culture_id?: string; skip?: number; limit?: number }
): Promise<Charge[]> {
  const { data } = await apiClient.get<Charge[]>(base(exploitationId), { params })
  return data
}

export async function getCharge(exploitationId: string, chargeId: string): Promise<Charge> {
  const { data } = await apiClient.get<Charge>(`${base(exploitationId)}/${chargeId}`)
  return data
}

export async function createCharge(
  exploitationId: string,
  payload: ChargeCreatePayload
): Promise<Charge> {
  const { data } = await apiClient.post<Charge>(base(exploitationId), payload)
  return data
}

export async function updateCharge(
  exploitationId: string,
  chargeId: string,
  payload: ChargeUpdatePayload
): Promise<Charge> {
  const { data } = await apiClient.patch<Charge>(
    `${base(exploitationId)}/${chargeId}`,
    payload
  )
  return data
}

export async function deleteCharge(exploitationId: string, chargeId: string): Promise<void> {
  await apiClient.delete(`${base(exploitationId)}/${chargeId}`)
}
