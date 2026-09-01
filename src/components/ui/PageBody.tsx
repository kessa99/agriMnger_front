import { cn } from '@/lib/utils'

/** Corps de page défilant sous l'en-tête fixe. */
export function PageBody({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex-1 overflow-y-auto px-5 pb-8 pt-6 sm:px-7', className)}>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  )
}
