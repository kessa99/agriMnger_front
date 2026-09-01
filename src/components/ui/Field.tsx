import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export const inputClass =
  'w-full rounded-[9px] border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink ' +
  'placeholder:text-ink-faint transition-colors ' +
  'focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 ' +
  'disabled:cursor-not-allowed disabled:bg-surface-muted'

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return <input ref={ref} className={cn(inputClass, className)} {...props} />
  }
)

export const Select = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(function Select({ className, children, ...props }, ref) {
  return (
    <select ref={ref} className={cn(inputClass, 'pr-8', className)} {...props}>
      {children}
    </select>
  )
})

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn(inputClass, 'resize-y', className)} {...props} />
})

export function Field({
  label,
  hint,
  error,
  aside,
  children,
}: {
  label: string
  hint?: string
  error?: string
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label className="text-[13px] font-semibold text-ink-soft">{label}</label>
        {aside}
      </div>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-brick">{error}</p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-ink-faint">{hint}</p>
      )}
    </div>
  )
}
