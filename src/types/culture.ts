import { CultureStatut } from './api'

export interface Culture {
  id: string
  exploitation_id: string
  nom: string
  variete: string | null
  saison: string
  date_debut: string
  date_fin_prevue: string | null
  statut: CultureStatut
  created_by: string
  created_at: string
  nb_charges: number
  nb_activites: number
  nb_surfaces: number
  nb_objectifs: number
}

export interface CultureCreatePayload {
  nom: string
  variete?: string
  saison: string
  date_debut: string
  date_fin_prevue?: string
  statut?: CultureStatut
}

export interface CultureUpdatePayload {
  nom?: string
  variete?: string
  saison?: string
  date_debut?: string
  date_fin_prevue?: string
  statut?: CultureStatut
}

export interface CultureListParams {
  statut?: CultureStatut
  saison?: string
  skip?: number
  limit?: number
}
