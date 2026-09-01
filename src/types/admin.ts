import { PlanCode, AbonnementStatut, UserRole } from './api'
import { PlanFeatures } from './exploitation'

export interface AdminUser {
  id: string
  nom: string
  prenom: string
  email: string
  role: UserRole
  actif: boolean
  exploitation: { id: string; nom: string } | null
  created_at: string
  last_login: string | null
}

export interface AdminExploitation {
  id: string
  nom: string
  localisation: string
  superficie_totale: number
  actif: boolean
  created_at: string
  owner: {
    id: string
    nom: string
    prenom: string
    email: string
  }
  // null si l'exploitation n'a aucun abonnement actif
  plan_actuel: {
    code: PlanCode
    nom: string
    statut: AbonnementStatut
  } | null
  nb_users: number
  nb_cultures: number
}

export interface AdminPlan {
  id: string
  code: PlanCode
  nom: string
  prix_mensuel: number
  max_users: number
  max_cultures: number
  max_surfaces: number
  max_transactions: number
  features: PlanFeatures
  nb_abonnements_actifs: number
  created_at: string
  updated_at: string
}

export interface AdminAbonnement {
  id: string
  exploitation: { id: string; nom: string }
  plan: { code: PlanCode; nom: string; prix_mensuel: number }
  statut: AbonnementStatut
  date_debut: string
  date_fin: string | null
  created_at: string
  updated_at: string
}

export interface AdminDashboard {
  total_exploitations: number
  exploitations_actives: number
  exploitations_inactives: number
  total_users: number
  repartition_plans: Record<PlanCode, number>
  mrr: number
  nouvelles_inscriptions_30j: { date: string; count: number }[]
  nouvelles_inscriptions_90j: { date: string; count: number }[]
}

export interface AlerteLimite {
  exploitation_id: string
  exploitation_nom: string
  plan_code: PlanCode
  ressource: string
  utilise: number
  limite: number
  pourcentage: number
}

export interface AbonnementExpirant {
  abonnement_id: string
  exploitation_id: string
  exploitation_nom: string
  plan_code: PlanCode
  date_fin: string
  jours_restants: number
}

export interface AdminMonitoring {
  alertes_limites: AlerteLimite[]
  abonnements_expirant_7j: AbonnementExpirant[]
  abonnements_expirant_30j: AbonnementExpirant[]
}

export interface AdminListParams {
  actif?: boolean
  plan_code?: PlanCode
  role?: UserRole
  statut?: AbonnementStatut
  skip?: number
  limit?: number
}
