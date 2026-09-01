import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  showPercent?: boolean
  /** Passe en ocre au-delà de 70%, en brique au-delà de 90%. */
  alertOnHigh?: boolean
  tone?: 'forest' | 'ocre' | 'brick'
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showPercent = true,
  alertOnHigh = true,
  tone = 'forest',
}: ProgressBarProps) {
  const unlimited = max === -1
  const pct = unlimited ? 0 : Math.min(100, Math.round((value / Math.max(max, 1)) * 100))

  const tones = { forest: 'bg-forest', ocre: 'bg-ocre', brick: 'bg-brick' }
  const barTone =
    alertOnHigh && pct >= 90 ? tones.brick : alertOnHigh && pct >= 70 ? tones.ocre : tones[tone]

  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="text-ink-muted">{label}</span>
          {showPercent && (
            <span className="tabular font-medium text-ink-soft">
              {value} / {unlimited ? '∞' : max}
            </span>
          )}
        </div>
      )}
      <div className="h-[5px] w-full overflow-hidden rounded-full bg-line-soft">
        <div
          className={cn('h-full rounded-full transition-all', barTone)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
