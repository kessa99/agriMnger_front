'use client'

import { useState } from 'react'
import { Sidebar } from './Sidebar'
import { Icon } from '@/components/ui/Icon'

/**
 * Coquille applicative : rail sombre fixe en desktop, tiroir en mobile.
 */
export function AppShell({
  exploitationId,
  children,
}: {
  exploitationId: string
  children: React.ReactNode
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-canvas">
      {/* Rail desktop */}
      <div className="hidden lg:flex">
        <Sidebar exploitationId={exploitationId} />
      </div>

      {/* Tiroir mobile */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-rail/60"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="relative">
            <Sidebar exploitationId={exploitationId} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Barre mobile */}
        <div className="flex items-center gap-3 border-b border-line bg-rail px-4 py-3 lg:hidden">
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Ouvrir le menu"
            className="rounded-lg p-1 text-rail-dim transition-colors hover:bg-rail-soft hover:text-rail-text"
          >
            <Icon name="menu" size={20} />
          </button>
          <span className="flex items-center gap-2 text-[15px] font-semibold text-[#f2f4f0]">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-rail-accent text-[#e8f0ea]">
              <Icon name="leaf" size={13} strokeWidth={1.8} />
            </span>
            AgriManager
          </span>
        </div>

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">{children}</main>
      </div>
    </div>
  )
}
