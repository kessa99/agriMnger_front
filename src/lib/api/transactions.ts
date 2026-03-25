import apiClient from './client'
import {
  Transaction,
  TransactionCreatePayload,
  TransactionUpdatePayload,
  TransactionListParams,
} from '@/types/transaction'

const base = (exploitationId: string) => `/exploitations/${exploitationId}/transactions`

export async function getTransactions(
  exploitationId: string,
  params?: TransactionListParams
): Promise<Transaction[]> {
  const { data } = await apiClient.get<Transaction[]>(base(exploitationId), { params })
  return data
}

export async function getTransaction(
  exploitationId: string,
  transactionId: string
): Promise<Transaction> {
  const { data } = await apiClient.get<Transaction>(
    `${base(exploitationId)}/${transactionId}`
  )
  return data
}

export async function createTransaction(
  exploitationId: string,
  payload: TransactionCreatePayload
): Promise<Transaction> {
  const { data } = await apiClient.post<Transaction>(base(exploitationId), payload)
  return data
}

export async function updateTransaction(
  exploitationId: string,
  transactionId: string,
  payload: TransactionUpdatePayload
): Promise<Transaction> {
  const { data } = await apiClient.patch<Transaction>(
    `${base(exploitationId)}/${transactionId}`,
    payload
  )
  return data
}

export async function deleteTransaction(
  exploitationId: string,
  transactionId: string
): Promise<void> {
  await apiClient.delete(`${base(exploitationId)}/${transactionId}`)
}
