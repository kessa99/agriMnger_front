'use client'

import { useAdminDashboard } from '@/hooks/useAdmin'
import { Spinner } from '@/components/ui/Spinner'
import { formatCurrency } from '@/lib/utils'

function KpiCard({
  label,
  value,
  icon,
  sub,
}: {
  label: string
  value: string | number
  icon: string
  sub?: string
}) {
  return (
    <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
          {sub && <p className="mt-0.5 text-xs text-gray-400">{sub}</p>}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  )
}

export default function AdminDashboardPage() {
  const { data, isLoading } = useAdminDashboard()

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!data) return null

  const totalInscriptions30j = data.nouvelles_inscriptions_30j.reduce(
    (s, d) => s + d.count,
    0
  )

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard Admin</h1>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <KpiCard
          label="Exploitations"
          value={data.total_exploitations}
          sub={`${data.exploitations_actives} actives`}
          icon="🏡"
        />
        <KpiCard
          label="Utilisateurs"
          value={data.total_users}
          icon="👥"
        />
        <KpiCard
          label="MRR"
          value={formatCurrency(data.mrr)}
          icon="💰"
        />
        <KpiCard
          label="Inscriptions (30j)"
          value={totalInscriptions30j}
          icon="📈"
        />
      </div>

      {/* Répartition plans */}
      <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5">
        <h2 className="mb-4 text-sm font-semibold text-gray-700">Répartition par plan</h2>
        <div className="flex gap-6">
          {Object.entries(data.repartition_plans).map(([plan, count]) => {
            const colors: Record<string, string> = {
              FREE: 'bg-gray-100 text-gray-700',
              PRO: 'bg-blue-100 text-blue-700',
              ENTERPRISE: 'bg-purple-100 text-purple-700',
            }
            return (
              <div key={plan} className="text-center">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                    colors[plan] ?? 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {plan}
                </span>
                <p className="mt-1 text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-xs text-gray-400">
                  {Math.round((count / data.total_exploitations) * 100)}%
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Historique inscriptions 30j */}
      {data.nouvelles_inscriptions_30j.length > 0 && (
        <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5">
          <h2 className="mb-4 text-sm font-semibold text-gray-700">
            Nouvelles inscriptions (30 derniers jours)
          </h2>
          <div className="flex items-end gap-2 h-24">
            {data.nouvelles_inscriptions_30j.map(({ date, count }) => {
              const maxCount = Math.max(...data.nouvelles_inscriptions_30j.map((d) => d.count))
              const height = maxCount > 0 ? Math.round((count / maxCount) * 100) : 0
              return (
                <div key={date} className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-xs text-gray-500">{count}</span>
                  <div
                    className="w-full rounded-t bg-green-500"
                    style={{ height: `${height}%`, minHeight: 4 }}
                  />
                  <span className="text-xs text-gray-400 truncate w-full text-center">
                    {date.split('-').slice(1).join('/')}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
