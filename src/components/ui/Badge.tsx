import { CultureStatut, ActiviteStatut, TransactionType, AbonnementStatut } from '@/types/api'
import { cn } from '@/lib/utils'

type BadgeVariant = 'forest' | 'ocre' | 'slate' | 'brick' | 'neutral' | 'mute'

/** Pastilles sourdes de la maquette : fond teinté, texte de la même famille. */
const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  forest: 'bg-tint-forest text-forest',
  ocre: 'bg-tint-ocre text-ocre-deep',
  slate: 'bg-tint-slate text-slate-ink',
  brick: 'bg-tint-brick text-brick',
  neutral: 'bg-tint-neutral text-[#4f5c50]',
  mute: 'bg-tint-mute text-ink-faint',
}

const CULTURE_STATUT_VARIANT: Record<CultureStatut, BadgeVariant> = {
  PLANIFIE: 'ocre',
  EN_COURS: 'forest',
  TERMINE: 'neutral',
  ABANDONNE: 'mute',
}

const ACTIVITE_STATUT_VARIANT: Record<ActiviteStatut, BadgeVariant> = {
  PLANIFIE: 'ocre',
  EN_COURS: 'forest',
  TERMINE: 'neutral',
}

const TRANSACTION_TYPE_VARIANT: Record<TransactionType, BadgeVariant> = {
  DEPENSE: 'brick',
  ENTREE: 'slate',
  RECETTE: 'forest',
}

const ABONNEMENT_STATUT_VARIANT: Record<AbonnementStatut, BadgeVariant> = {
  ACTIF: 'forest',
  EXPIRE: 'mute',
  SUSPENDU: 'ocre',
  ANNULE: 'brick',
}

interface BadgeProps {
  variant?: BadgeVariant
  cultureStatut?: CultureStatut
  activiteStatut?: ActiviteStatut
  transactionType?: TransactionType
  abonnementStatut?: AbonnementStatut
  /** Point de couleur devant le libellé — utilisé dans les tableaux de statut. */
  dot?: boolean
  children: React.ReactNode
}

export function Badge({
  variant,
  cultureStatut,
  activiteStatut,
  transactionType,
  abonnementStatut,
  dot = false,
  children,
}: BadgeProps) {
  const v =
    variant ??
    (cultureStatut ? CULTURE_STATUT_VARIANT[cultureStatut] : undefined) ??
    (activiteStatut ? ACTIVITE_STATUT_VARIANT[activiteStatut] : undefined) ??
    (transactionType ? TRANSACTION_TYPE_VARIANT[transactionType] : undefined) ??
    (abonnementStatut ? ABONNEMENT_STATUT_VARIANT[abonnementStatut] : undefined) ??
    'mute'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold',
        VARIANT_CLASSES[v]
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
