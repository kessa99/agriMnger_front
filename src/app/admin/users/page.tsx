'use client'

import { useState } from 'react'
import { useAdminUsers, useUpdateAdminUser, useResetUserPassword } from '@/hooks/useAdmin'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LoadingBlock } from '@/components/ui/Spinner'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageBody } from '@/components/ui/PageBody'
import { EmptyState } from '@/components/ui/EmptyState'
import { Modal, ModalActions } from '@/components/ui/Modal'
import { Field, Input, Select } from '@/components/ui/Field'
import { Toolbar } from '@/components/ui/Toolbar'
import { Table, TableCard, Td, Th, Thead, Tr } from '@/components/ui/Table'
import { useUiStore } from '@/store/uiStore'
import { formatDate, getErrorMessage } from '@/lib/utils'

function ResetPasswordModal({
  userId,
  userName,
  onClose,
}: {
  userId: string
  userName: string
  onClose: () => void
}) {
  const { mutateAsync, isPending } = useResetUserPassword()
  const { addToast } = useUiStore()
  const [password, setPassword] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    try {
      await mutateAsync({ userId, password })
      addToast({ type: 'success', message: 'Mot de passe réinitialisé' })
      onClose()
    } catch (err) {
      addToast({ type: 'error', message: getErrorMessage(err) })
    }
  }

  return (
    <Modal
      title="Réinitialiser le mot de passe"
      description={userName}
      onClose={onClose}
      width="max-w-sm"
    >
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Field label="Nouveau mot de passe" hint="8 caractères minimum">
          <Input
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
        </Field>
        <ModalActions>
          <Button type="button" variant="secondary" onClick={onClose}>
            Annuler
          </Button>
          <Button type="submit" variant="danger" loading={isPending}>
            Réinitialiser
          </Button>
        </ModalActions>
      </form>
    </Modal>
  )
}

export default function AdminUsersPage() {
  const [filterActif, setFilterActif] = useState<'' | 'true' | 'false'>('')
  const [resetTarget, setResetTarget] = useState<{ id: string; name: string } | null>(null)

  const { data: users, isLoading } = useAdminUsers({
    actif: filterActif === '' ? undefined : filterActif === 'true',
  })
  const { mutateAsync: updateUser } = useUpdateAdminUser()
  const { addToast } = useUiStore()

  async function handleToggleActif(userId: string, actif: boolean) {
    try {
      await updateUser({ userId, payload: { actif: !actif } })
      addToast({ type: 'success', message: actif ? 'Compte désactivé' : 'Compte activé' })
    } catch (err) {
      addToast({ type: 'error', message: getErrorMessage(err) })
    }
  }

  return (
    <>
      <PageHeader
        title="Utilisateurs"
        subtitle={
          users?.length ? `${users.length} compte${users.length > 1 ? 's' : ''}` : undefined
        }
      />

      <PageBody>
        <Toolbar
          right={
            <Select
              aria-label="Filtrer par statut"
              className="w-auto py-2 text-[13px]"
              value={filterActif}
              onChange={(e) => setFilterActif(e.target.value as '' | 'true' | 'false')}
            >
              <option value="">Tous</option>
              <option value="true">Actifs</option>
              <option value="false">Inactifs</option>
            </Select>
          }
        />

        {isLoading ? (
          <LoadingBlock height="h-48" />
        ) : !users?.length ? (
          <EmptyState
            icon="users"
            title="Aucun utilisateur"
            description="Aucun compte ne correspond à ce filtre."
          />
        ) : (
          <TableCard>
            <Table>
              <Thead>
                <Th>Utilisateur</Th>
                <Th>Rôle</Th>
                <Th>Exploitation</Th>
                <Th>Inscrit le</Th>
                <Th>Statut</Th>
                <Th align="right">Actions</Th>
              </Thead>
              <tbody>
                {users.map((u) => (
                  <Tr key={u.id}>
                    <Td>
                      <div className="font-semibold text-ink">
                        {u.prenom} {u.nom}
                      </div>
                      <div className="text-[11px] text-ink-faint">{u.email}</div>
                    </Td>
                    <Td>
                      <Badge variant={u.role === 'SUPERADMIN' ? 'slate' : 'mute'}>{u.role}</Badge>
                    </Td>
                    <Td>{u.exploitation?.nom ?? '—'}</Td>
                    <Td className="tabular text-ink-faint">{formatDate(u.created_at)}</Td>
                    <Td>
                      <Badge variant={u.actif ? 'forest' : 'mute'} dot>
                        {u.actif ? 'Actif' : 'Inactif'}
                      </Badge>
                    </Td>
                    <Td align="right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleToggleActif(u.id, u.actif)}
                        >
                          {u.actif ? 'Désactiver' : 'Activer'}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            setResetTarget({ id: u.id, name: `${u.prenom} ${u.nom}` })
                          }
                        >
                          Reset MDP
                        </Button>
                      </div>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </TableCard>
        )}
      </PageBody>

      {resetTarget && (
        <ResetPasswordModal
          userId={resetTarget.id}
          userName={resetTarget.name}
          onClose={() => setResetTarget(null)}
        />
      )}
    </>
  )
}
