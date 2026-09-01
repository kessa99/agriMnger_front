'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { useAuth } from '@/hooks/useAuth'
import { useExploitation, useDashboard } from '@/hooks/useExploitation'
import { Icon, IconName } from '@/components/ui/Icon'
import { cn, getInitials } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  icon: IconName
  /** Route exacte : le tableau de bord ne doit pas rester actif sur ses enfants. */
  exact?: boolean
}

function NavLink({
  item,
  badge,
  onNavigate,
}: {
  item: NavItem
  badge?: React.ReactNode
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const active = item.exact
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(item.href + '/')

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex items-center justify-between gap-3 rounded-lg px-2.5 py-2.5 text-sm transition-colors',
        active
          ? 'bg-rail-accent font-semibold text-white'
          : 'text-rail-dim hover:bg-rail-soft hover:text-rail-text'
      )}
    >
      <span className="flex items-center gap-3">
        <Icon name={item.icon} size={17} />
        <span>{item.label}</span>
      </span>
      {badge}
    </Link>
  )
}

export function Sidebar({
  exploitationId,
  onNavigate,
}: {
  exploitationId: string
  onNavigate?: () => void
}) {
  const { user } = useAuthStore()
  const { logout } = useAuth()
  const { data: exploitation } = useExploitation(exploitationId)
  const { data: dashboard } = useDashboard(exploitationId)

  const base = `/exploitations/${exploitationId}`
  const navItems: NavItem[] = [
    { href: base, label: 'Tableau de bord', icon: 'grid', exact: true },
    { href: `${base}/cultures`, label: 'Cultures', icon: 'leaf' },
    { href: `${base}/activites`, label: 'Activités', icon: 'list' },
    { href: `${base}/charges`, label: 'Charges', icon: 'coins' },
    { href: `${base}/transactions`, label: 'Transactions', icon: 'exchange' },
    { href: `${base}/surfaces`, label: 'Surfaces', icon: 'map' },
    { href: `${base}/objectifs`, label: 'Objectifs', icon: 'target' },
  ]

  // Le compteur de transactions passe en ocre quand le plan sature.
  const txUsage = dashboard?.utilisation_plan?.transactions
  const txPct =
    txUsage && txUsage.limite > 0 ? Math.round((txUsage.utilise / txUsage.limite) * 100) : null
  const txBadge =
    txPct !== null && txPct >= 70 ? (
      <span className="tabular rounded-full bg-[#3d2a12] px-1.5 py-px text-[11px] font-semibold text-[#e0a252]">
        {txPct}%
      </span>
    ) : undefined

  return (
    <aside className="flex h-full w-[232px] flex-none flex-col bg-rail">
      {/* Marque */}
      <div className="flex items-center gap-2.5 px-[18px] pb-4 pt-5">
        <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] bg-rail-accent text-[#e8f0ea]">
          <Icon name="leaf" size={15} strokeWidth={1.8} />
        </span>
        <span className="text-[15px] font-semibold text-[#f2f4f0]">AgriManager</span>
      </div>

      {/* Exploitation courante */}
      <div className="px-[18px] pb-3">
        <div className="rounded-lg border border-rail-line-strong bg-rail-soft px-2.5 py-2">
          <span className="block text-[10px] uppercase tracking-[0.08em] text-rail-muted">
            Exploitation
          </span>
          <span className="block truncate text-[13px] font-medium text-rail-text">
            {exploitation?.nom ?? '—'}
          </span>
          {exploitation?.localisation && (
            <span className="block truncate text-[11px] text-rail-muted">
              {exploitation.localisation}
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-1.5">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            badge={item.label === 'Transactions' ? txBadge : undefined}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      {/* Utilisateur */}
      <div className="flex items-center gap-2.5 border-t border-rail-line p-3">
        <div className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-lg bg-rail-accent text-xs font-semibold text-[#e8f0ea]">
          {user ? getInitials(user.nom ?? '', user.prenom ?? '') : '—'}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium text-rail-text">
            {user?.prenom} {user?.nom}
          </p>
          <p className="truncate text-[11px] text-rail-muted">
            {dashboard?.plan_code ? `Plan ${dashboard.plan_code}` : user?.email}
          </p>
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
