'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { useUiStore } from '@/store/uiStore'
import { useAuth } from '@/hooks/useAuth'

interface NavItem {
  href: string
  label: string
  icon: string
}

function NavLink({ href, label, icon }: NavItem) {
  const pathname = usePathname()
  const active = pathname === href || pathname.startsWith(href + '/')

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        active
          ? 'bg-green-100 text-green-800'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <span className="text-base">{icon}</span>
      <span>{label}</span>
    </Link>
  )
}

export function Sidebar({ exploitationId }: { exploitationId: string }) {
  const { user } = useAuthStore()
  const { logout } = useAuth()

  const navItems: NavItem[] = [
    { href: `/exploitations/${exploitationId}`, label: 'Tableau de bord', icon: '🏠' },
    {
      href: `/exploitations/${exploitationId}/cultures`,
      label: 'Cultures',
      icon: '🌱',
    },
    {
      href: `/exploitations/${exploitationId}/activites`,
      label: 'Activités',
      icon: '📋',
    },
    {
      href: `/exploitations/${exploitationId}/charges`,
      label: 'Charges',
      icon: '💰',
    },
    {
      href: `/exploitations/${exploitationId}/transactions`,
      label: 'Transactions',
      icon: '💳',
    },
    {
      href: `/exploitations/${exploitationId}/surfaces`,
      label: 'Surfaces',
      icon: '🗺️',
    },
    {
      href: `/exploitations/${exploitationId}/objectifs`,
      label: 'Objectifs',
      icon: '🎯',
    },
  ]

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex items-center gap-2 border-b border-gray-200 p-4">
        <span className="text-xl">🌾</span>
        <span className="font-bold text-green-700">AgriManager</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-gray-200 p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700">
            {user?.prenom?.[0]}
            {user?.nom?.[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-gray-900">
              {user?.prenom} {user?.nom}
            </p>
            <p className="truncate text-xs text-gray-500">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm text-gray-500 hover:bg-gray-100"
        >
          🚪 Déconnexion
        </button>
      </div>
    </aside>
  )
}
