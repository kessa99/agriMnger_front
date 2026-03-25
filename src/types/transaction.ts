import { TransactionType } from './api'

export interface Transaction {
  id: string
  exploitation_id: string
  culture_id: string | null
  type: TransactionType
  categorie: string
  libelle: string
  montant: number
  date: string
  piece_justificative: string | null
  created_by: string
  created_at: string
}

export interface TransactionCreatePayload {
  culture_id?: string | null
  type: TransactionType
  categorie: string
  libelle: string
  montant: number
  date: string
  piece_justificative?: string | null
}

export interface TransactionUpdatePayload {
  type?: TransactionType
  categorie?: string
  libelle?: string
  montant?: number
  date?: string
  piece_justificative?: string | null
}

export interface TransactionListParams {
  culture_id?: string
  type?: TransactionType
  skip?: number
  limit?: number
}
