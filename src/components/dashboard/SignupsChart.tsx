'use client'

import { formatNumber } from '@/lib/utils'

/**
 * Inscriptions par jour sur la fenêtre glissante.
 * Une seule série : une seule couleur, pas de légende, pas de valeur sur
 * chaque barre — seul le maximum est étiqueté, le reste est au survol.
 */
export function SignupsChart({
  data,
}: {
  data: { date: string; count: number }[]
}) {
  if (data.length === 0) return null

  const max = Math.max(...data.map((d) => d.count))
  const indexMax = data.findIndex((d) => d.count === max)

  const jourCourt = (iso: string) =>
    new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short' }).format(new Date(iso))

  return (
    <figure className="m-0">
      <div className="flex h-28 items-end gap-[2px] border-b border-line" role="img"
        aria-label={`Inscriptions quotidiennes, maximum ${max} le ${jourCourt(data[indexMax].date)}`}>
        {data.map(({ date, count }, i) => {
          const hauteur = max > 0 ? (count / max) * 100 : 0
          return (
            <div key={date} className="group relative flex h-full flex-1 items-end">
              {/* Étiquette du pic, affichée seule */}
              {i === indexMax && count > 0 && (
                <span className="tabular absolute -top-1 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-ink">
                  {count}
                </span>
              )}
              <div
                className="w-full rounded-t bg-forest transition-opacity group-hover:opacity-70"
                style={{ height: `${Math.max(hauteur, count > 0 ? 3 : 1)}%` }}
              />
              {/* Info au survol */}
              <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-line bg-surface px-2 py-1 text-[11px] shadow-[0_6px_18px_rgba(20,37,28,0.14)] group-hover:block">
                <span className="tabular font-semibold text-ink">{formatNumber(count)}</span>
                <span className="text-ink-muted"> · {jourCourt(date)}</span>
              </div>
            </div>
          )
        })}
      </div>
      <figcaption className="mt-2 flex justify-between text-[11px] text-ink-faint">
        <span>{jourCourt(data[0].date)}</span>
        <span>{jourCourt(data[data.length - 1].date)}</span>
      </figcaption>
    </figure>
  )
}
