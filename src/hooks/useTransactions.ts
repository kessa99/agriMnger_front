'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '@/lib/api/transactions'
import {
  TransactionCreatePayload,
  TransactionUpdatePayload,
  TransactionListParams,
} from '@/types/transaction'

export function useTransactions(exploitationId: string, params?: TransactionListParams) {
  return useQuery({
    queryKey: ['transactions', exploitationId, params],
    queryFn: () => api.getTransactions(exploitationId, params),
    enabled: !!exploitationId,
  })
}

export function useCreateTransaction(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: TransactionCreatePayload) =>
      api.createTransaction(exploitationId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['transactions', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useUpdateTransaction(exploitationId: string, transactionId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: TransactionUpdatePayload) =>
      api.updateTransaction(exploitationId, transactionId, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['transactions', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}

export function useDeleteTransaction(exploitationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (transactionId: string) =>
      api.deleteTransaction(exploitationId, transactionId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['transactions', exploitationId] })
      qc.invalidateQueries({ queryKey: ['dashboard', exploitationId] })
    },
  })
}
