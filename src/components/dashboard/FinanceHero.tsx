import { cn, formatNumber } from '@/lib/utils'

function HeroFigure({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn('border-rail-hairline sm:border-l sm:pl-5', className)}>
      <div className="text-xs text-rail-label">{label}</div>
      <div className="tabular mt-1 text-xl font-semibold text-[#eef3ef]">{value}</div>
    </div>
  )
}

/**
 * Bandeau financier du tableau de bord : solde de campagne en grand,
 * recettes / dépenses / charges en appui.
 */
export function FinanceHero({
  solde,
  recettes,
  depenses,
  charges,
  devise,
}: {
  solde: number
  recettes: number
  depenses: number
  charges: number
  devise: string
}) {
  return (
    <div className="grid gap-6 rounded-2xl bg-rail px-6 py-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:items-end">
      <div>
        <div className="text-xs uppercase tracking-[0.06em] text-rail-label">
          Solde de campagne
        </div>
        <div className="tabular mt-2 text-[34px] font-bold leading-none tracking-[-0.02em] text-white">
          {formatNumber(solde)}
        </div>
        <div className="mt-1.5 text-[13px] text-rail-dim">
          {devise} · recettes moins dépenses
        </div>
      </div>
      <HeroFigure label="Recettes" value={formatNumber(recettes)} />
      <HeroFigure label="Dépenses" value={formatNumber(depenses)} />
      <HeroFigure label="Charges" value={formatNumber(charges)} />
    </div>
  )
}
