'use client'

import { useAdminMonitoring } from '@/hooks/useAdmin'
import { Spinner } from '@/components/ui/Spinner'
import { formatDate } from '@/lib/utils'

export default function MonitoringPage() {
  const { data, isLoading } = useAdminMonitoring()

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Monitoring</h1>

      {/* Alertes limites */}
      <div className="rounded-xl bg-white border border-gray-100 shadow-sm">
        <div className="border-b border-gray-100 px-5 py-3 flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          <h2 className="font-semibold text-gray-900">
            Alertes limites de plan
            {data.alertes_limites.length > 0 && (
              <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-600">
                {data.alertes_limites.length}
              </span>
            )}
          </h2>
        </div>
        <div className="p-5">
          {data.alertes_limites.length === 0 ? (
            <p className="text-sm text-gray-400">Aucune alerte. Tout va bien ✓</p>
          ) : (
            <div className="space-y-3">
              {data.alertes_limites.map((a, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-orange-100 bg-orange-50 px-4 py-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{a.exploitation_nom}</p>
                      <p className="text-xs text-gray-500">
                        Plan {a.plan_code} · {a.ressource}
                      </p>
                    </div>
                    <span
                      className={`text-lg font-bold ${
                        a.pourcentage >= 100 ? 'text-red-600' : 'text-orange-600'
                      }`}
                    >
                      {a.pourcentage.toFixed(0)}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-orange-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        a.pourcentage >= 100 ? 'bg-red-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${Math.min(100, a.pourcentage)}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    {a.utilise} / {a.limite} utilisé(s)
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Abonnements expirant dans 7j */}
      <div className="rounded-xl bg-white border border-gray-100 shadow-sm">
        <div className="border-b border-gray-100 px-5 py-3 flex items-center gap-2">
          <span className="text-lg">🔴</span>
          <h2 className="font-semibold text-gray-900">
            Expirent dans 7 jours
            {data.abonnements_expirant_7j.length > 0 && (
              <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-600">
                {data.abonnements_expirant_7j.length}
              </span>
            )}
          </h2>
        </div>
        <div className="p-5">
          {data.abonnements_expirant_7j.length === 0 ? (
            <p className="text-sm text-gray-400">Aucun abonnement critique.</p>
          ) : (
            <AbonnementList items={data.abonnements_expirant_7j} urgent />
          )}
        </div>
      </div>

      {/* Abonnements expirant dans 30j */}
      <div className="rounded-xl bg-white border border-gray-100 shadow-sm">
        <div className="border-b border-gray-100 px-5 py-3 flex items-center gap-2">
          <span className="text-lg">🟡</span>
          <h2 className="font-semibold text-gray-900">
            Expirent dans 30 jours
            {data.abonnements_expirant_30j.length > 0 && (
              <span className="ml-2 rounded-full bg-yellow-100 px-2 py-0.5 text-xs text-yellow-700">
                {data.abonnements_expirant_30j.length}
              </span>
            )}
          </h2>
        </div>
        <div className="p-5">
          {data.abonnements_expirant_30j.length === 0 ? (
            <p className="text-sm text-gray-400">Aucun abonnement à surveiller.</p>
          ) : (
            <AbonnementList items={data.abonnements_expirant_30j} urgent={false} />
          )}
        </div>
      </div>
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
    <div className="space-y-2">
      {items.map((a, i) => (
        <div
          key={i}
          className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
            urgent ? 'border-red-100 bg-red-50' : 'border-yellow-100 bg-yellow-50'
          }`}
        >
          <div>
            <p className="font-medium text-gray-900">{a.exploitation_nom}</p>
            <p className="text-xs text-gray-500">
              Plan {a.plan_code} · expire le {formatDate(a.date_fin)}
            </p>
          </div>
          <span
            className={`text-sm font-bold ${urgent ? 'text-red-600' : 'text-yellow-700'}`}
          >
            J−{a.jours_restants}
          </span>
        </div>
      ))}
    </div>
  )
}
