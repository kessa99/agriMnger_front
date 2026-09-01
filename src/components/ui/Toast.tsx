'use client'

import { useEffect } from 'react'
import { useUiStore } from '@/store/uiStore'
import { Icon, IconName } from './Icon'

export function ToastContainer() {
  const { toasts, removeToast } = useUiStore()

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  )
}

const TONES: Record<'success' | 'error' | 'info', { bar: string; icon: IconName }> = {
  success: { bar: 'bg-forest', icon: 'check' },
  error: { bar: 'bg-brick', icon: 'alert' },
  info: { bar: 'bg-slate-ink', icon: 'info' },
}

function ToastItem({
  type,
  message,
  onClose,
}: {
  type: 'success' | 'error' | 'info'
  message: string
  onClose: () => void
}) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000)
    return () => clearTimeout(t)
  }, [onClose])

  const tone = TONES[type]

  return (
    <div
      role="status"
      className="flex w-80 items-start gap-3 overflow-hidden rounded-xl border border-line bg-surface py-3 pl-0 pr-3 shadow-[0_10px_30px_rgba(20,37,28,0.15)]"
    >
      <span className={`h-full w-1 self-stretch ${tone.bar}`} />
      <span className={`mt-0.5 ${type === 'error' ? 'text-brick' : type === 'success' ? 'text-forest' : 'text-slate-ink'}`}>
        <Icon name={tone.icon} size={16} strokeWidth={2} />
      </span>
      <span className="flex-1 text-[13px] leading-snug text-ink-soft">{message}</span>
      <button
        onClick={onClose}
        aria-label="Fermer"
        className="mt-0.5 text-ink-faint transition-colors hover:text-ink"
      >
        <Icon name="close" size={14} strokeWidth={2} />
      </button>
    </div>
  )
}
