'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useAuthStore } from '@/store/authStore'
import { Icon, IconName } from '@/components/ui/Icon'
import { cn, getInitials } from '@/lib/utils'

const NAV: { href: string; label: string; icon: IconName }[] = [
  { href: '/admin', label: 'Tableau de bord', icon: 'grid' },
  { href: '/admin/monitoring', label: 'Monitoring', icon: 'pulse' },
  { href: '/admin/exploitations', label: 'Exploitations', icon: 'building' },
  { href: '/admin/users', label: 'Utilisateurs', icon: 'users' },
  { href: '/admin/plans', label: 'Plans', icon: 'target' },
  { href: '/admin/abonnements', label: 'Abonnements', icon: 'card' },
]

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const { logout } = useAuth()
  const { user } = useAuthStore()

  return (
    <aside className="flex h-full w-[232px] flex-none flex-col bg-rail">
      <div className="flex items-center gap-2.5 px-[18px] pb-4 pt-5">
        <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] bg-rail-accent text-[#e8f0ea]">
          <Icon name="leaf" size={15} strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <div className="text-[15px] font-semibold leading-tight text-[#f2f4f0]">AgriManager</div>
          <div className="text-[11px] text-rail-muted">Administration</div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-1.5">
        {NAV.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm transition-colors',
                active
                  ? 'bg-rail-accent font-semibold text-white'
                  : 'text-rail-dim hover:bg-rail-soft hover:text-rail-text'
              )}
            >
              <Icon name={icon} size={17} />
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="flex items-center gap-2.5 border-t border-rail-line p-3">
        <div className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-lg bg-rail-accent text-xs font-semibold text-[#e8f0ea]">
          {user ? getInitials(user.nom ?? '', user.prenom ?? '') : '—'}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium text-rail-text">
            {user?.prenom} {user?.nom}
          </p>
          <p className="truncate text-[11px] text-rail-muted">Superadmin</p>
        </div>
        <button
          onClick={logout}
          aria-label="Déconnexion"
          title="Déconnexion"
          className="rounded-md p-1 text-rail-muted transition-colors hover:bg-rail-soft hover:text-rail-text"
        >
          <Icon name="logout" size={16} />
        </button>
      </div>
    </aside>
  )
}
