'use client'

import { cn } from '@/lib/utils'
import { Icon } from './Icon'

/** Barre de filtres au-dessus d'un tableau : onglets à gauche, recherche à droite. */
export function Toolbar({
  children,
  right,
}: {
  children?: React.ReactNode
  right?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-1.5">{children}</div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  )
}

export interface FilterTab<T extends string> {
  value: T
  label: string
  count?: number
}

/** Onglets de filtre en pastilles, l'actif seul portant une bordure. */
export function FilterTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: FilterTab<T>[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tabs.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            aria-pressed={active}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-xs transition-colors',
              active
                ? 'border-line-strong bg-surface font-semibold text-ink'
                : 'border-transparent font-medium text-ink-muted hover:bg-line-soft'
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="tabular ml-1.5 text-ink-faint">{tab.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Rechercher',
  className,
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-3 py-[7px] focus-within:border-forest',
        className
      )}
    >
      <span className="text-ink-faint">
        <Icon name="search" size={15} strokeWidth={1.8} />
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full min-w-0 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-faint"
      />
    </div>
  )
}

/** Bouton de suppression discret, en fin de ligne de tableau. */
export function DeleteButton({
  onClick,
  label = 'Supprimer',
  disabled,
}: {
  onClick: () => void
  label?: string
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="rounded-md p-1.5 text-ink-faint transition-colors hover:bg-tint-brick hover:text-brick disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink-faint"
    >
      <Icon name="trash" size={15} />
    </button>
  )
}
