export interface Objectif {
  id: string
  exploitation_id: string
  culture_id: string
  speculation: string
  quantite_cible: number
  unite: string
  chiffre_affaires_cible: number
  mois: string
  periode: string
  created_by: string
  created_at: string
}

export interface ObjectifCreatePayload {
  culture_id: string
  speculation: string
  quantite_cible: number
  unite: string
  chiffre_affaires_cible: number
  mois: string
  periode: string
}

export interface ObjectifUpdatePayload {
  speculation?: string
  quantite_cible?: number
  unite?: string
  chiffre_affaires_cible?: number
  mois?: string
  periode?: string
}
