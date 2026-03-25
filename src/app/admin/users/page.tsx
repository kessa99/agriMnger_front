'use client'

import { useState } from 'react'
import { useAdminUsers, useUpdateAdminUser, useResetUserPassword } from '@/hooks/useAdmin'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-1 text-lg font-semibold">Réinitialiser le mot de passe</h2>
        <p className="text-sm text-gray-500 mb-4">{userName}</p>
        <form onSubmit={submit} className="space-y-3">
          <input
            type="password"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Nouveau mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
          <div className="flex gap-3">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
              Annuler
            </button>
            <button type="submit" disabled={isPending}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50">
              {isPending && <Spinner size="sm" />}
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </div>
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
      addToast({
        type: 'success',
        message: actif ? 'Compte désactivé' : 'Compte activé',
      })
    } catch (err) {
      addToast({ type: 'error', message: getErrorMessage(err) })
    }
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Utilisateurs</h1>

      <select
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
        value={filterActif}
        onChange={(e) => setFilterActif(e.target.value as '' | 'true' | 'false')}
      >
        <option value="">Tous</option>
        <option value="true">Actifs</option>
        <option value="false">Inactifs</option>
      </select>

      {isLoading ? (
        <div className="flex h-40 items-center justify-center"><Spinner /></div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left">Utilisateur</th>
                <th className="px-4 py-3 text-left">Rôle</th>
                <th className="px-4 py-3 text-left">Exploitation</th>
                <th className="px-4 py-3 text-left">Inscrit le</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users?.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{u.prenom} {u.nom}</p>
                    <p className="text-xs text-gray-400">{u.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={u.role === 'SUPERADMIN' ? 'purple' : 'blue'}>
                      {u.role}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {u.exploitation?.nom ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(u.created_at)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={u.actif ? 'green' : 'gray'}>
                      {u.actif ? 'Actif' : 'Inactif'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => handleToggleActif(u.id, u.actif)}
                      className={`text-xs ${u.actif ? 'text-orange-500 hover:text-orange-700' : 'text-green-500 hover:text-green-700'}`}
                    >
                      {u.actif ? 'Désactiver' : 'Activer'}
                    </button>
                    <button
                      onClick={() =>
                        setResetTarget({ id: u.id, name: `${u.prenom} ${u.nom}` })
                      }
                      className="text-xs text-red-400 hover:text-red-600"
                    >
                      Reset MDP
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {resetTarget && (
        <ResetPasswordModal
          userId={resetTarget.id}
          userName={resetTarget.name}
          onClose={() => setResetTarget(null)}
        />
      )}
    </div>
  )
}
