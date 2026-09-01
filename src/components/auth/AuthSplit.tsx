import { Icon } from '@/components/ui/Icon'

const POINTS = [
  'Cultures, parcelles et activités suivies du semis à la récolte',
  'Charges et recettes consolidées en un solde de campagne',
  'Objectifs de chiffre d’affaires suivis au fil de la saison',
]

/**
 * Écran d'authentification en deux volets : argumentaire sur fond rail à
 * gauche, formulaire à droite. En mobile, le volet sombre devient un bandeau.
 */
export function AuthSplit({
  title,
  subtitle,
  headline,
  children,
}: {
  title: string
  subtitle: string
  headline: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Volet sombre */}
      <div className="flex flex-col justify-between gap-8 bg-rail px-6 py-10 lg:w-[44%] lg:px-10 lg:py-11">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-rail-accent text-[#e8f0ea]">
            <Icon name="leaf" size={16} strokeWidth={1.8} />
          </span>
          <span className="text-base font-bold text-[#f2f4f0]">AgriManager</span>
        </div>

        <div>
          <h2 className="max-w-[18ch] text-[23px] font-bold leading-[1.25] tracking-[-0.02em] text-white lg:text-[30px] lg:leading-[1.2]">
            {headline}
          </h2>
          <p className="mt-3.5 max-w-[34ch] text-sm leading-relaxed text-rail-dim">
            Cultures, parcelles, charges et recettes suivies au jour le jour, du semis à la
            vente.
          </p>
        </div>

        <ul className="hidden flex-col gap-3 lg:flex">
          {POINTS.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-[13px] text-rail-dim">
              <span className="mt-0.5 text-rail-accent">
                <Icon name="check" size={15} strokeWidth={2.2} />
              </span>
              <span className="max-w-[38ch] leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Volet formulaire */}
      <div className="flex flex-1 items-center justify-center bg-surface-muted px-6 py-10 lg:px-10">
        <div className="w-full max-w-[380px]">
          <h1 className="text-xl font-bold tracking-[-0.015em] text-ink lg:text-2xl">{title}</h1>
          <p className="mt-1.5 text-sm text-ink-muted">{subtitle}</p>
          <div className="mt-6 lg:mt-7">{children}</div>
        </div>
      </div>
    </div>
  )
}
