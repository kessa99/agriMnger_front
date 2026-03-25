interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  showPercent?: boolean
  color?: 'green' | 'blue' | 'yellow' | 'red'
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showPercent = true,
  color = 'green',
}: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100))

  const colorClass = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  }[color]

  const alertColor = pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-yellow-500' : colorClass

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex justify-between text-xs text-gray-600">
          <span>{label}</span>
          {showPercent && (
            <span>
              {value} / {max === -1 ? '∞' : max}
            </span>
          )}
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-full transition-all ${alertColor}`}
          style={{ width: `${max === -1 ? 0 : pct}%` }}
        />
      </div>
    </div>
  )
}
