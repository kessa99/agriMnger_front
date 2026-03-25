'use client'

import { useState } from 'react'
import { useAdminPlans } from '@/hooks/useAdmin'
import { Spinner } from '@/components/ui/Spinner'
import * as api from '@/lib/api/admin'
import { useQueryClient } from '@tanstack/react-query'
import { useUiStore } from '@/store/uiStore'
import { formatCurrency, getErrorMessage } from '@/lib/utils'
import { AdminPlan } from '@/types/admin'

const FEATURE_LABELS: Record<string, string> = {
  export_csv: 'Export CSV',
  rapports_avances: 'Rapports avancés',
  multi_saison: 'Multi-saison',
  ia: 'IA',
  api_access: 'Accès API',
}

function EditPlanModal({
  plan,
  onClose,
}: {
  plan: AdminPlan
  onClose: () => void
}) {
  const qc = useQueryClient()
  const { addToast } = useUiStore()
  const [isPending, setIsPending] = useState(false)
  const [form, setForm] = useState({
    nom: plan.nom,
    prix_mensuel: plan.prix_mensuel,
    max_users: plan.max_users,
    max_cultures: plan.max_cultures,
    max_surfaces: plan.max_surfaces,
    max_transactions: plan.max_transactions,
    features: { ...plan.features },
  })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setIsPending(true)
    try {
      await api.updateAdminPlan(plan.id, form)
      qc.invalidateQueries({ queryKey: ['admin-plans'] })
      addToast({ type: 'success', message: 'Plan mis à jour' })
      onClose()
    } catch (err) {
      addToast({ type: 'error', message: getErrorMessage(err) })
    } finally {
      setIsPending(false)
    }
  }

  const inp =
    'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-lg font-semibold">Modifier {plan.code}</h2>
        <form onSubmit={submit} className="space-y-3">
          <input className={inp} placeholder="Nom du plan" value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
          <input type="number" className={inp} placeholder="Prix mensuel (FCFA)"
            value={form.prix_mensuel} min={0}
            onChange={(e) => setForm({ ...form, prix_mensuel: parseInt(e.target.value) || 0 })} />
          <div className="grid grid-cols-2 gap-2">
            {[
              ['max_users', 'Max utilisateurs'],
              ['max_cultures', 'Max cultures'],
              ['max_surfaces', 'Max surfaces'],
              ['max_transactions', 'Max transactions'],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="text-xs text-gray-500">{label} (-1 = illimité)</label>
                <input type="number" className={inp} min={-1}
                  value={form[key as keyof typeof form] as number}
                  onChange={(e) => setForm({ ...form, [key]: parseInt(e.target.value) || -1 })} />
              </div>
            ))}
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Fonctionnalités</p>
            <div className="space-y-2">
              {Object.entries(FEATURE_LABELS).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox"
                    checked={form.features[key as keyof typeof form.features]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        features: { ...form.features, [key]: e.target.checked },
                      })
                    }
                  />
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
              Annuler
            </button>
            <button type="submit" disabled={isPending}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
              {isPending && <Spinner size="sm" />}
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function AdminPlansPage() {
  const { data: plans, isLoading } = useAdminPlans()
  const [editing, setEditing] = useState<AdminPlan | null>(null)

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center"><Spinner size="lg" /></div>
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Plans</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        {plans?.map((plan) => (
          <div key={plan.id} className="rounded-xl bg-white border border-gray-100 shadow-sm p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-bold text-gray-900 text-lg">{plan.nom}</p>
                <p className="text-xs text-gray-400">{plan.code}</p>
              </div>
              <button
                onClick={() => setEditing(plan)}
                className="text-xs text-green-600 hover:underline"
              >
                Modifier
              </button>
            </div>

            <p className="text-2xl font-bold text-green-700 mb-4">
              {plan.prix_mensuel === 0 ? 'Gratuit' : formatCurrency(plan.prix_mensuel) + '/mois'}
            </p>

            <div className="space-y-1 text-sm mb-4">
              {[
                ['Utilisateurs', plan.max_users],
                ['Cultures', plan.max_cultures],
                ['Surfaces', plan.max_surfaces],
                ['Transactions', plan.max_transactions],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-gray-600">
                  <span>{label}</span>
                  <span className="font-medium">{val === -1 ? '∞' : val}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-1">
              {Object.entries(FEATURE_LABELS).map(([key, label]) => (
                <div key={key} className="flex items-center gap-2 text-xs">
                  <span className={plan.features[key as keyof typeof plan.features] ? 'text-green-500' : 'text-gray-300'}>
                    {plan.features[key as keyof typeof plan.features] ? '✓' : '✗'}
                  </span>
                  <span className={plan.features[key as keyof typeof plan.features] ? 'text-gray-700' : 'text-gray-400'}>
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs text-gray-400">
              {plan.nb_abonnements_actifs} abonnement(s) actif(s)
            </p>
          </div>
        ))}
      </div>

      {editing && (
        <EditPlanModal plan={editing} onClose={() => setEditing(null)} />
      )}
    </div>
  )
}
