'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊' },
  { href: '/admin/monitoring', label: 'Monitoring', icon: '🔔' },
  { href: '/admin/exploitations', label: 'Exploitations', icon: '🏡' },
  { href: '/admin/users', label: 'Utilisateurs', icon: '👥' },
  { href: '/admin/plans', label: 'Plans', icon: '📦' },
  { href: '/admin/abonnements', label: 'Abonnements', icon: '💳' },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-gray-900">
      <div className="flex items-center gap-2 border-b border-gray-700 p-4">
        <span className="text-xl">⚙️</span>
        <div>
          <span className="font-bold text-white">AgriManager</span>
          <p className="text-xs text-gray-400">Administration</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? 'bg-green-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-gray-700 p-3">
        <button
          onClick={logout}
          className="w-full rounded-lg px-3 py-2 text-left text-sm text-gray-400 hover:bg-gray-800 hover:text-white"
        >
          🚪 Déconnexion
        </button>
      </div>
    </aside>
  )
}
