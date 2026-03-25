import { CultureStatut, ActiviteStatut, TransactionType, AbonnementStatut } from '@/types/api'

type BadgeVariant = 'green' | 'yellow' | 'blue' | 'red' | 'gray' | 'purple'

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  green: 'bg-green-100 text-green-800',
  yellow: 'bg-yellow-100 text-yellow-800',
  blue: 'bg-blue-100 text-blue-800',
  red: 'bg-red-100 text-red-800',
  gray: 'bg-gray-100 text-gray-700',
  purple: 'bg-purple-100 text-purple-800',
}

const CULTURE_STATUT_VARIANT: Record<CultureStatut, BadgeVariant> = {
  PLANIFIE: 'yellow',
  EN_COURS: 'blue',
  TERMINE: 'green',
  ABANDONNE: 'gray',
}

const ACTIVITE_STATUT_VARIANT: Record<ActiviteStatut, BadgeVariant> = {
  PLANIFIE: 'yellow',
  EN_COURS: 'blue',
  TERMINE: 'green',
}

const TRANSACTION_TYPE_VARIANT: Record<TransactionType, BadgeVariant> = {
  DEPENSE: 'red',
  ENTREE: 'blue',
  RECETTE: 'green',
}

const ABONNEMENT_STATUT_VARIANT: Record<AbonnementStatut, BadgeVariant> = {
  ACTIF: 'green',
  EXPIRE: 'gray',
  SUSPENDU: 'yellow',
  ANNULE: 'red',
}

interface BadgeProps {
  variant?: BadgeVariant
  cultureStatut?: CultureStatut
  activiteStatut?: ActiviteStatut
  transactionType?: TransactionType
  abonnementStatut?: AbonnementStatut
  children: React.ReactNode
}

export function Badge({
  variant,
  cultureStatut,
  activiteStatut,
  transactionType,
  abonnementStatut,
  children,
}: BadgeProps) {
  const v =
    variant ??
    (cultureStatut ? CULTURE_STATUT_VARIANT[cultureStatut] : undefined) ??
    (activiteStatut ? ACTIVITE_STATUT_VARIANT[activiteStatut] : undefined) ??
    (transactionType ? TRANSACTION_TYPE_VARIANT[transactionType] : undefined) ??
    (abonnementStatut ? ABONNEMENT_STATUT_VARIANT[abonnementStatut] : undefined) ??
    'gray'

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${VARIANT_CLASSES[v]}`}
    >
      {children}
    </span>
  )
}
