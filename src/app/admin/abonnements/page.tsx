'use client'

import { useState } from 'react'
import { useAdminAbonnements, useUpdateAdminAbonnement } from '@/hooks/useAdmin'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'
import { useUiStore } from '@/store/uiStore'
import { formatDate, getErrorMessage } from '@/lib/utils'
import { AbonnementStatut, PlanCode } from '@/types/api'

const STATUT_LABELS: Record<AbonnementStatut, string> = {
  ACTIF: 'Actif',
  EXPIRE: 'Expiré',
  SUSPENDU: 'Suspendu',
  ANNULE: 'Annulé',
}

const PLAN_COLORS: Record<string, string> = {
  FREE: 'bg-gray-100 text-gray-700',
  PRO: 'bg-blue-100 text-blue-700',
  ENTERPRISE: 'bg-purple-100 text-purple-700',
}

export default function AdminAbonnementsPage() {
  const [filterStatut, setFilterStatut] = useState<AbonnementStatut | ''>('')
  const [filterPlan, setFilterPlan] = useState<PlanCode | ''>('')

  const { data: abonnements, isLoading } = useAdminAbonnements({
    statut: filterStatut || undefined,
    plan_code: filterPlan || undefined,
  })
  const { mutateAsync: updateAbonnement } = useUpdateAdminAbonnement()
  const { addToast } = useUiStore()

  async function handleSuspendre(id: string, statut: AbonnementStatut) {
    const newStatut: AbonnementStatut = statut === 'SUSPENDU' ? 'ACTIF' : 'SUSPENDU'
    try {
      await updateAbonnement({ abonnementId: id, payload: { statut: newStatut } })
      addToast({
        type: 'success',
        message: newStatut === 'SUSPENDU' ? 'Abonnement suspendu' : 'Abonnement réactivé',
      })
    } catch (err) {
      addToast({ type: 'error', message: getErrorMessage(err) })
    }
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Abonnements</h1>

      <div className="flex gap-3">
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          value={filterStatut}
          onChange={(e) => setFilterStatut(e.target.value as AbonnementStatut | '')}
        >
          <option value="">Tous les statuts</option>
          {(Object.keys(STATUT_LABELS) as AbonnementStatut[]).map((s) => (
            <option key={s} value={s}>{STATUT_LABELS[s]}</option>
          ))}
        </select>
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          value={filterPlan}
          onChange={(e) => setFilterPlan(e.target.value as PlanCode | '')}
        >
          <option value="">Tous les plans</option>
          {(['FREE', 'PRO', 'ENTERPRISE'] as PlanCode[]).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="flex h-40 items-center justify-center"><Spinner /></div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left">Exploitation</th>
                <th className="px-4 py-3 text-left">Plan</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Début</th>
                <th className="px-4 py-3 text-left">Fin</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {abonnements?.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {a.exploitation.nom}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${PLAN_COLORS[a.plan.code] ?? 'bg-gray-100 text-gray-700'}`}>
                      {a.plan.code}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge abonnementStatut={a.statut}>{STATUT_LABELS[a.statut]}</Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(a.date_debut)}</td>
                  <td className="px-4 py-3 text-gray-400">
                    {a.date_fin ? formatDate(a.date_fin) : '—'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {(a.statut === 'ACTIF' || a.statut === 'SUSPENDU') && (
                      <button
                        onClick={() => handleSuspendre(a.id, a.statut)}
                        className={`text-xs ${
                          a.statut === 'SUSPENDU'
                            ? 'text-green-500 hover:text-green-700'
                            : 'text-orange-500 hover:text-orange-700'
                        }`}
                      >
                        {a.statut === 'SUSPENDU' ? 'Réactiver' : 'Suspendre'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
