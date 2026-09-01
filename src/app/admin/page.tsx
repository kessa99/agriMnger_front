'use client'

import { useAdminDashboard } from '@/hooks/useAdmin'
import { LoadingBlock } from '@/components/ui/Spinner'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageBody } from '@/components/ui/PageBody'
import { Card, CardHeader } from '@/components/ui/Card'
import { StatCard } from '@/components/ui/StatCard'
import { SignupsChart } from '@/components/dashboard/SignupsChart'
import { formatCompact, formatNumber } from '@/lib/utils'

export default function AdminDashboardPage() {
  const { data, isLoading } = useAdminDashboard()

  if (isLoading) return <LoadingBlock height="h-screen" />
  if (!data) return null

  const inscriptions30j = data.nouvelles_inscriptions_30j.reduce((s, d) => s + d.count, 0)

  return (
    <>
      <PageHeader title="Tableau de bord" subtitle="Vue d’ensemble de la plateforme" />

      <PageBody>
        {/* Revenu récurrent */}
        <div className="grid gap-6 rounded-2xl bg-rail px-6 py-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.06em] text-rail-label">
              Revenu mensuel récurrent
            </div>
            <div className="tabular mt-2 text-[34px] font-bold leading-none tracking-[-0.02em] text-white">
              {formatNumber(data.mrr)}
            </div>
            <div className="mt-1.5 text-[13px] text-rail-dim">FCFA · abonnements actifs</div>
          </div>
          <div className="border-rail-hairline sm:border-l sm:pl-5">
            <div className="text-xs text-rail-label">Exploitations</div>
            <div className="tabular mt-1 text-xl font-semibold text-[#eef3ef]">
              {formatNumber(data.total_exploitations)}
            </div>
          </div>
          <div className="border-rail-hairline sm:border-l sm:pl-5">
            <div className="text-xs text-rail-label">Actives</div>
            <div className="tabular mt-1 text-xl font-semibold text-[#eef3ef]">
              {formatNumber(data.exploitations_actives)}
            </div>
          </div>
          <div className="border-rail-hairline sm:border-l sm:pl-5">
            <div className="text-xs text-rail-label">Utilisateurs</div>
            <div className="tabular mt-1 text-xl font-semibold text-[#eef3ef]">
              {formatNumber(data.total_users)}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            icon="building"
            label="Exploitations actives"
            value={formatNumber(data.exploitations_actives)}
            sub={`sur ${data.total_exploitations}`}
            progress={
              data.total_exploitations > 0
                ? (data.exploitations_actives / data.total_exploitations) * 100
                : 0
            }
          />
          <StatCard
            icon="users"
            label="Utilisateurs"
            value={formatNumber(data.total_users)}
          />
          <StatCard
            icon="pulse"
            label="Inscriptions (30 j)"
            value={formatNumber(inscriptions30j)}
            sub={`~${formatCompact(Math.round(inscriptions30j / 30))} / jour`}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <Card className="px-5 py-4">
            <h2 className="text-[13px] font-bold text-ink">Répartition par plan</h2>
            <div className="mt-4 flex flex-col gap-3.5">
              {Object.entries(data.repartition_plans).map(([plan, count]) => {
                const pct =
                  data.total_exploitations > 0
                    ? Math.round((count / data.total_exploitations) * 100)
                    : 0
                return (
                  <div key={plan}>
                    <div className="flex items-baseline justify-between gap-3 text-[13px]">
                      <span className="font-medium text-ink">{plan}</span>
                      <span className="tabular text-ink-muted">
                        {count} · {pct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-[5px] overflow-hidden rounded-full bg-line-soft">
                      <div className="h-full rounded-full bg-forest" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {data.nouvelles_inscriptions_30j.length > 0 && (
            <Card className="overflow-hidden">
              <CardHeader
                title="Nouvelles inscriptions"
                action={
                  <span className="tabular text-xs text-ink-muted">
                    {inscriptions30j} sur 30 jours
                  </span>
                }
              />
              <div className="px-5 py-5">
                <SignupsChart data={data.nouvelles_inscriptions_30j} />
              </div>
            </Card>
          )}
        </div>
      </PageBody>
    </>
  )
}
