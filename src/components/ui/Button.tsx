import { cn } from '@/lib/utils'
import { Icon, IconName } from './Icon'
import { Spinner } from './Spinner'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'ocre'
type Size = 'sm' | 'md'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-rail text-white hover:bg-forest-deep border border-transparent',
  secondary:
    'bg-surface text-ink-soft border border-line-strong hover:bg-surface-muted',
  ghost: 'bg-transparent text-ink-muted border border-transparent hover:bg-line-soft',
  danger: 'bg-brick text-white border border-transparent hover:opacity-90',
  ocre: 'bg-ocre text-white border border-transparent hover:opacity-90',
}

const SIZES: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-3.5 py-2 text-[13px] gap-1.5',
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  icon?: IconName
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  loading,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-semibold transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/40',
        'disabled:cursor-not-allowed disabled:opacity-50',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {loading ? <Spinner size="sm" /> : icon && <Icon name={icon} size={15} strokeWidth={2} />}
      {children}
    </button>
  )
}
