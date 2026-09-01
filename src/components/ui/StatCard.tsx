import { cn } from '@/lib/utils'
import { Icon, IconName } from './Icon'

/**
 * Carte KPI de la maquette : icône + libellé en tête, grand chiffre tabulaire,
 * précision à côté, et barre de progression facultative.
 */
export function StatCard({
  icon,
  label,
  value,
  sub,
  progress,
  progressTone = 'forest',
  className,
}: {
  icon: IconName
  label: string
  value: React.ReactNode
  sub?: React.ReactNode
  progress?: number
  progressTone?: 'forest' | 'ocre' | 'brick'
  className?: string
}) {
  const tones = { forest: 'bg-forest', ocre: 'bg-ocre', brick: 'bg-brick' }

  return (
    <div className={cn('rounded-xl border border-line bg-surface px-5 py-4', className)}>
      <div className="flex items-center gap-2.5 text-ink-muted">
        <Icon name={icon} size={16} />
        <span className="text-[13px] font-medium">{label}</span>
      </div>
      <div className="mt-2.5 flex items-baseline gap-2">
        <span className="tabular text-[28px] font-bold leading-none text-ink">{value}</span>
        {sub && <span className="text-[13px] text-ink-muted">{sub}</span>}
      </div>
      {progress !== undefined && (
        <div className="mt-2.5 h-[5px] overflow-hidden rounded-full bg-line-soft">
          <div
            className={cn('h-full rounded-full transition-all', tones[progressTone])}
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      )}
    </div>
  )
}
