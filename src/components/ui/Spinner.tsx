export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = { sm: 'h-3.5 w-3.5', md: 'h-6 w-6', lg: 'h-9 w-9' }[size]
  return (
    <div
      className={`${sizeClass} animate-spin rounded-full border-2 border-current border-t-transparent opacity-70`}
      role="status"
      aria-label="Chargement"
    />
  )
}

/** Zone de chargement centrée, pour les corps de page. */
export function LoadingBlock({ height = 'h-64' }: { height?: string }) {
  return (
    <div className={`flex ${height} items-center justify-center text-forest`}>
      <Spinner size="lg" />
    </div>
  )
}
