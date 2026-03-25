export interface Charge {
  id: string
  exploitation_id: string
  culture_id: string
  parametre: string
  description: string | null
  unite: string
  quantite: number
  cout_unitaire: number
  cout_total: number
  date: string
  created_by: string
  created_at: string
}

export interface ChargeCreatePayload {
  culture_id: string
  parametre: string
  description?: string
  unite: string
  quantite: number
  cout_unitaire: number
  date: string
}

export interface ChargeUpdatePayload {
  parametre?: string
  description?: string
  unite?: string
  quantite?: number
  cout_unitaire?: number
  date?: string
}
