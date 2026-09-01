import { cn } from '@/lib/utils'

/** Enveloppe : carte à bords arrondis, tableau à l'intérieur. */
export function TableCard({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-line bg-surface', className)}>
      {children}
    </div>
  )
}

export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px]">{children}</table>
    </div>
  )
}

export function Th({
  align = 'left',
  className,
  children,
}: {
  align?: 'left' | 'right' | 'center'
  className?: string
  children?: React.ReactNode
}) {
  return (
    <th
      className={cn(
        'px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-faint first:pl-5 last:pr-5',
        align === 'right' && 'text-right',
        align === 'center' && 'text-center',
        align === 'left' && 'text-left',
        className
      )}
    >
      {children}
    </th>
  )
}

export function Thead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="bg-surface-muted">
      <tr>{children}</tr>
    </thead>
  )
}

export function Tr({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn('border-t border-line-soft transition-colors hover:bg-surface-muted', className)}
      {...props}
    >
      {children}
    </tr>
  )
}

export function Td({
  align = 'left',
  className,
  children,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement> & { align?: 'left' | 'right' | 'center' }) {
  return (
    <td
      className={cn(
        'px-3 py-3.5 text-ink-muted first:pl-5 last:pr-5',
        align === 'right' && 'text-right',
        align === 'center' && 'text-center',
        className
      )}
      {...props}
    >
      {children}
    </td>
  )
}

/** Cellule montant : gras, chiffres tabulaires, couleur portée par le signe. */
export function TdAmount({
  value,
  tone = 'ink',
  className,
}: {
  value: React.ReactNode
  tone?: 'ink' | 'forest' | 'brick' | 'faint'
  className?: string
}) {
  const tones = {
    ink: 'text-ink',
    forest: 'text-forest',
    brick: 'text-brick',
    faint: 'text-ink-faint',
  }
  return (
    <Td align="right" className={cn('tabular font-bold', tones[tone], className)}>
      {value}
    </Td>
  )
}
