'use client'

import { useState } from 'react'
import { useAdminAbonnements, useUpdateAdminAbonnement } from '@/hooks/useAdmin'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { PlanBadge } from '@/components/admin/PlanBadge'
import { LoadingBlock } from '@/components/ui/Spinner'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageBody } from '@/components/ui/PageBody'
import { EmptyState } from '@/components/ui/EmptyState'
import { Select } from '@/components/ui/Field'
import { Toolbar } from '@/components/ui/Toolbar'
import { Table, TableCard, Td, Th, Thead, Tr } from '@/components/ui/Table'
import { useUiStore } from '@/store/uiStore'
import { formatDate, getErrorMessage } from '@/lib/utils'
import { AbonnementStatut, PlanCode } from '@/types/api'

const STATUT_LABELS: Record<AbonnementStatut, string> = {
  ACTIF: 'Actif',
  EXPIRE: 'Expiré',
  SUSPENDU: 'Suspendu',
  ANNULE: 'Annulé',
}

const PLANS: PlanCode[] = ['FREE', 'PRO', 'ENTERPRISE']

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
    <>
      <PageHeader
        title="Abonnements"
        subtitle={
          abonnements?.length
            ? `${abonnements.length} abonnement${abonnements.length > 1 ? 's' : ''}`
            : undefined
        }
      />

      <PageBody>
        <Toolbar
          right={
            <>
              <Select
                aria-label="Filtrer par statut"
                className="w-auto py-2 text-[13px]"
                value={filterStatut}
                onChange={(e) => setFilterStatut(e.target.value as AbonnementStatut | '')}
              >
                <option value="">Tous les statuts</option>
                {(Object.keys(STATUT_LABELS) as AbonnementStatut[]).map((s) => (
                  <option key={s} value={s}>
                    {STATUT_LABELS[s]}
                  </option>
                ))}
              </Select>
              <Select
                aria-label="Filtrer par plan"
                className="w-auto py-2 text-[13px]"
                value={filterPlan}
                onChange={(e) => setFilterPlan(e.target.value as PlanCode | '')}
              >
                <option value="">Tous les plans</option>
                {PLANS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </Select>
            </>
          }
        />

        {isLoading ? (
          <LoadingBlock height="h-48" />
        ) : !abonnements?.length ? (
          <EmptyState
            icon="card"
            title="Aucun abonnement"
            description="Aucun abonnement ne correspond à ces filtres."
          />
        ) : (
          <TableCard>
            <Table>
              <Thead>
                <Th>Exploitation</Th>
                <Th>Plan</Th>
                <Th>Statut</Th>
                <Th>Début</Th>
                <Th>Fin</Th>
                <Th align="right">Actions</Th>
              </Thead>
              <tbody>
                {abonnements.map((a) => (
                  <Tr key={a.id}>
                    <Td className="font-semibold text-ink">{a.exploitation.nom}</Td>
                    <Td>
                      <PlanBadge code={a.plan.code} />
                    </Td>
                    <Td>
                      <Badge abonnementStatut={a.statut} dot>
                        {STATUT_LABELS[a.statut]}
                      </Badge>
                    </Td>
                    <Td className="tabular text-ink-faint">{formatDate(a.date_debut)}</Td>
                    <Td className="tabular text-ink-faint">
                      {a.date_fin ? formatDate(a.date_fin) : '—'}
                    </Td>
                    <Td align="right">
                      {(a.statut === 'ACTIF' || a.statut === 'SUSPENDU') && (
                        <Button
                          size="sm"
                          variant={a.statut === 'SUSPENDU' ? 'secondary' : 'ghost'}
                          onClick={() => handleSuspendre(a.id, a.statut)}
                        >
                          {a.statut === 'SUSPENDU' ? 'Réactiver' : 'Suspendre'}
                        </Button>
                      )}
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </TableCard>
        )}
      </PageBody>
    </>
  )
}
