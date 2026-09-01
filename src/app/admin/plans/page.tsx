'use client'

import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useAdminPlans } from '@/hooks/useAdmin'
import * as api from '@/lib/api/admin'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { LoadingBlock } from '@/components/ui/Spinner'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageBody } from '@/components/ui/PageBody'
import { Modal, ModalActions } from '@/components/ui/Modal'
import { Field, Input } from '@/components/ui/Field'
import { PlanBadge } from '@/components/admin/PlanBadge'
import { useUiStore } from '@/store/uiStore'
import { cn, formatNumber, getErrorMessage } from '@/lib/utils'
import { AdminPlan } from '@/types/admin'

const FEATURE_LABELS: Record<string, string> = {
  export_csv: 'Export CSV',
  rapports_avances: 'Rapports avancés',
  multi_saison: 'Multi-saison',
  ia: 'IA',
  api_access: 'Accès API',
}

const LIMITES: [keyof AdminPlan & string, string][] = [
  ['max_users', 'Utilisateurs'],
  ['max_cultures', 'Cultures'],
  ['max_surfaces', 'Surfaces'],
  ['max_transactions', 'Transactions'],
]

function EditPlanModal({ plan, onClose }: { plan: AdminPlan; onClose: () => void }) {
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

  return (
    <Modal title={`Modifier le plan ${plan.code}`} onClose={onClose}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Field label="Nom du plan">
          <Input
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            required
          />
        </Field>

        <Field label="Prix mensuel">
          <Input
            type="number"
            min={0}
            value={form.prix_mensuel}
            onChange={(e) => setForm({ ...form, prix_mensuel: parseInt(e.target.value) || 0 })}
          />
        </Field>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
            Limites · −1 pour illimité
          </p>
          <div className="grid grid-cols-2 gap-3">
            {LIMITES.map(([key, label]) => (
              <Field key={key} label={label}>
                <Input
                  type="number"
                  min={-1}
                  value={form[key as keyof typeof form] as number}
                  onChange={(e) => setForm({ ...form, [key]: parseInt(e.target.value) || -1 })}
                />
              </Field>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
            Fonctionnalités
          </p>
          <div className="flex flex-col gap-1">
            {Object.entries(FEATURE_LABELS).map(([key, label]) => (
              <label
                key={key}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-surface-muted"
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-forest"
                  checked={form.features[key as keyof typeof form.features]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      features: { ...form.features, [key]: e.target.checked },
                    })
                  }
                />
                <span className="text-[13px] text-ink-soft">{label}</span>
              </label>
            ))}
          </div>
        </div>

        <ModalActions>
          <Button type="button" variant="secondary" onClick={onClose}>
            Annuler
          </Button>
          <Button type="submit" loading={isPending}>
            Enregistrer
          </Button>
        </ModalActions>
      </form>
    </Modal>
  )
}

export default function AdminPlansPage() {
  const { data: plans, isLoading } = useAdminPlans()
  const [editing, setEditing] = useState<AdminPlan | null>(null)

  if (isLoading) return <LoadingBlock height="h-screen" />

  return (
    <>
      <PageHeader title="Plans" subtitle="Tarifs, limites et fonctionnalités par plan" />

      <PageBody>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plans?.map((plan) => (
            <Card key={plan.id} className="flex flex-col px-5 py-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-base font-bold text-ink">{plan.nom}</p>
                  <div className="mt-1.5">
                    <PlanBadge code={plan.code} />
                  </div>
                </div>
                <Button size="sm" variant="secondary" onClick={() => setEditing(plan)}>
                  Modifier
                </Button>
              </div>

              <p className="tabular mt-4 text-[26px] font-bold leading-none text-ink">
                {plan.prix_mensuel === 0 ? (
                  'Gratuit'
                ) : (
                  <>
                    {formatNumber(plan.prix_mensuel)}
                    <span className="ml-1.5 text-[13px] font-medium text-ink-muted">
                      FCFA / mois
                    </span>
                  </>
                )}
              </p>

              <div className="mt-5 flex flex-col gap-1.5">
                {LIMITES.map(([key, label]) => {
                  const val = plan[key] as number
                  return (
                    <div key={key} className="flex justify-between text-[13px]">
                      <span className="text-ink-muted">{label}</span>
                      <span className="tabular font-semibold text-ink">
                        {val === -1 ? '∞' : formatNumber(val)}
                      </span>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 flex flex-col gap-1.5 border-t border-line-soft pt-4">
                {Object.entries(FEATURE_LABELS).map(([key, label]) => {
                  const inclus = plan.features[key as keyof typeof plan.features]
                  return (
                    <div key={key} className="flex items-center gap-2 text-xs">
                      <span className={inclus ? 'text-forest' : 'text-line-strong'}>
                        <Icon name={inclus ? 'check' : 'close'} size={13} strokeWidth={2.4} />
                      </span>
                      <span className={cn(inclus ? 'text-ink-soft' : 'text-ink-faint')}>
                        {label}
                      </span>
                    </div>
                  )
                })}
              </div>

              <p className="tabular mt-4 text-[11px] text-ink-faint">
                {plan.nb_abonnements_actifs} abonnement
                {plan.nb_abonnements_actifs > 1 ? 's' : ''} actif
                {plan.nb_abonnements_actifs > 1 ? 's' : ''}
              </p>
            </Card>
          ))}
        </div>
      </PageBody>

      {editing && <EditPlanModal plan={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
