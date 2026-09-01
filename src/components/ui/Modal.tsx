'use client'

import { useEffect } from 'react'
import { Icon } from './Icon'

export function Modal({
  title,
  description,
  onClose,
  children,
  width = 'max-w-md',
}: {
  title: string
  description?: string
  onClose: () => void
  children: React.ReactNode
  width?: string
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-rail/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${width} max-h-[92vh] overflow-y-auto rounded-2xl border border-line bg-surface shadow-[0_20px_60px_rgba(20,37,28,0.25)]`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line-soft px-6 py-5">
          <div>
            <h2 className="text-base font-bold tracking-[-0.01em] text-ink">{title}</h2>
            {description && <p className="mt-0.5 text-[13px] text-ink-muted">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="-mr-1 rounded-lg p-1.5 text-ink-faint transition-colors hover:bg-line-soft hover:text-ink"
          >
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

/** Pied de modale : Annuler à gauche, action principale à droite. */
export function ModalActions({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-3 pt-2 [&>*]:flex-1">{children}</div>
}
