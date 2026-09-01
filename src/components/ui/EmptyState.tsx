import { Icon, IconName } from './Icon'

export function EmptyState({
  icon = 'leaf',
  title,
  description,
  action,
}: {
  icon?: IconName
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tint-forest text-forest">
        <Icon name={icon} size={20} />
      </span>
      <p className="mt-4 text-sm font-semibold text-ink">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-ink-muted">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
