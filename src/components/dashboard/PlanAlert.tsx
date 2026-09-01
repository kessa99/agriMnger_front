import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { UtilisationItem } from '@/types/exploitation'

const LABELS: Record<string, string> = {
  cultures: 'cultures',
  surfaces: 'surfaces',
  transactions: 'transactions',
  users: 'utilisateurs',
}

/**
 * Encart ocre affiché quand une limite du plan approche de la saturation.
 * Retourne `null` en dessous du seuil : pas de bruit quand tout va bien.
 */
export function PlanAlert({
  planCode,
  usage,
  seuil = 70,
}: {
  planCode: string
  usage: Record<string, UtilisationItem>
  seuil?: number
}) {
  const critique = Object.entries(usage)
    .filter(([, u]) => u && u.limite > 0)
    .map(([key, u]) => ({
      key,
      pct: Math.round((u.utilise / u.limite) * 100),
      utilise: u.utilise,
      limite: u.limite,
    }))
    .sort((a, b) => b.pct - a.pct)[0]

  if (!critique || critique.pct < seuil) return null

  return (
    <div className="rounded-xl border border-tint-ocre-line bg-tint-ocre px-5 py-4">
      <div className="flex items-center gap-2.5 text-ocre-deep">
        <Icon name="alert" size={16} strokeWidth={1.8} />
        <span className="text-[13px] font-bold">Plan {planCode} bientôt saturé</span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
        {critique.utilise} {LABELS[critique.key] ?? critique.key} sur {critique.limite}. Passez au
        plan supérieur pour continuer à enregistrer la campagne.
      </p>
      <div className="mt-2.5 h-[5px] overflow-hidden rounded-full bg-[#f0e2c8]">
        <div
          className="h-full rounded-full bg-ocre"
          style={{ width: `${Math.min(100, critique.pct)}%` }}
        />
      </div>
    </div>
  )
}
