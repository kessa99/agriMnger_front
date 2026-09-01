'use client'

import { useAdminMonitoring } from '@/hooks/useAdmin'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { LoadingBlock } from '@/components/ui/Spinner'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageBody } from '@/components/ui/PageBody'
import { PlanBadge } from '@/components/admin/PlanBadge'
import { cn, formatDate, formatNumber } from '@/lib/utils'

function SectionHeader({
  title,
  count,
  tone,
}: {
  title: string
  count: number
  tone: 'brick' | 'ocre' | 'neutral'
}) {
  const tones = {
    brick: 'bg-tint-brick text-brick',
    ocre: 'bg-tint-ocre text-ocre-deep',
    neutral: 'bg-tint-neutral text-[#4f5c50]',
  }
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line-soft px-5 py-4">
      <h2 className="text-[13px] font-bold text-ink">{title}</h2>
      <span
        className={cn(
          'tabular rounded-full px-2.5 py-0.5 text-xs font-semibold',
          count > 0 ? tones[tone] : 'bg-tint-neutral text-ink-faint'
        )}
      >
        {count}
      </span>
    </div>
  )
}

function RienASignaler({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2.5 px-5 py-8 text-[13px] text-ink-faint">
      <span className="text-forest">
        <Icon name="check" size={16} strokeWidth={2.2} />
      </span>
      {message}
    </div>
  )
}

function AbonnementList({
  items,
  urgent,
}: {
  items: {
    exploitation_nom: string
    plan_code: string
    date_fin: string
    jours_restants: number
  }[]
  urgent: boolean
}) {
  return (
    <div className="flex flex-col divide-y divide-line-soft">
      {items.map((a, i) => (
        <div key={i} className="flex items-center justify-between gap-4 px-5 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-ink">{a.exploitation_nom}</p>
            <p className="text-[11px] text-ink-faint">Expire le {formatDate(a.date_fin)}</p>
          </div>
          <div className="flex flex-none items-center gap-3">
            <PlanBadge code={a.plan_code} />
            <span
              className={cn(
                'tabular text-[13px] font-bold',
                urgent ? 'text-brick' : 'text-ocre-deep'
              )}
            >
              J−{a.jours_restants}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function MonitoringPage() {
  const { data, isLoading } = useAdminMonitoring()

  if (isLoading) return <LoadingBlock height="h-screen" />
  if (!data) return null

  const alertesCritiques = data.alertes_limites.filter((a) => a.pourcentage >= 100).length

  return (
    <>
      <PageHeader
        title="Monitoring"
        subtitle={
          data.alertes_limites.length === 0 && data.abonnements_expirant_7j.length === 0
            ? 'Rien à signaler'
            : `${data.alertes_limites.length} limite${
                data.alertes_limites.length > 1 ? 's' : ''
              } sous surveillance${
                alertesCritiques > 0 ? ` · ${alertesCritiques} dépassée(s)` : ''
              }`
        }
      />

      <PageBody>
        {/* Limites de plan */}
        <Card className="overflow-hidden">
          <SectionHeader
            title="Limites de plan"
            count={data.alertes_limites.length}
            tone={alertesCritiques > 0 ? 'brick' : 'ocre'}
          />
          {data.alertes_limites.length === 0 ? (
            <RienASignaler message="Aucune exploitation proche de ses limites." />
          ) : (
            <div className="flex flex-col divide-y divide-line-soft">
              {data.alertes_limites.map((a, i) => {
                const critique = a.pourcentage >= 100
                return (
                  <div key={i} className="px-5 py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-ink">
                          {a.exploitation_nom}
                        </p>
                        <p className="text-[11px] text-ink-faint">
                          {a.ressource} · {formatNumber(a.utilise)} sur {formatNumber(a.limite)}
                        </p>
                      </div>
                      <div className="flex flex-none items-center gap-3">
                        <PlanBadge code={a.plan_code} />
                        <span
                          className={cn(
                            'tabular text-[15px] font-bold',
                            critique ? 'text-brick' : 'text-ocre-deep'
                          )}
                        >
                          {a.pourcentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    <div className="mt-2.5 h-[5px] overflow-hidden rounded-full bg-line-soft">
                      <div
                        className={cn('h-full rounded-full', critique ? 'bg-brick' : 'bg-ocre')}
                        style={{ width: `${Math.min(100, a.pourcentage)}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>

        <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
          <Card className="overflow-hidden">
            <SectionHeader
              title="Expirent dans 7 jours"
              count={data.abonnements_expirant_7j.length}
              tone="brick"
            />
            {data.abonnements_expirant_7j.length === 0 ? (
              <RienASignaler message="Aucun abonnement critique." />
            ) : (
              <AbonnementList items={data.abonnements_expirant_7j} urgent />
            )}
          </Card>

          <Card className="overflow-hidden">
            <SectionHeader
              title="Expirent dans 30 jours"
              count={data.abonnements_expirant_30j.length}
              tone="ocre"
            />
            {data.abonnements_expirant_30j.length === 0 ? (
              <RienASignaler message="Aucun abonnement à surveiller." />
            ) : (
              <AbonnementList items={data.abonnements_expirant_30j} urgent={false} />
            )}
          </Card>
        </div>
      </PageBody>
    </>
  )
}
