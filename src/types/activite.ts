import { ActiviteStatut } from './api'

export interface Tache {
  id: string
  activite_id?: string
  titre: string
  effectuee: boolean
  date_effectuee: string | null
  note: string | null
}

export interface Activite {
  id: string
  exploitation_id: string
  culture_id: string
  titre: string
  description: string | null
  responsable_id: string | null
  statut: ActiviteStatut
  avancement: number
  date_debut_prevue: string
  date_fin_prevue: string
  date_fin_reelle: string | null
  observations: string | null
  created_by: string
  created_at: string
  updated_at: string
  nb_taches: number
  nb_taches_done: number
  taches: Tache[]
}

export interface ActiviteCreatePayload {
  culture_id: string
  titre: string
  description?: string
  responsable_id?: string
  date_debut_prevue: string
  date_fin_prevue: string
  observations?: string
}

export interface ActiviteUpdatePayload {
  titre?: string
  statut?: ActiviteStatut
  avancement?: number
  observations?: string
  date_fin_reelle?: string | null
}

export interface TacheCreatePayload {
  titre: string
  note?: string
}

export interface TacheUpdatePayload {
  effectuee?: boolean
  note?: string
}
