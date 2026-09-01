export function formatCurrency(amount: number, devise = 'FCFA'): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount) + ' ' + devise
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr))
}

export function formatDateInput(dateStr: string): string {
  return new Date(dateStr).toISOString().split('T')[0]
}

export function toISOString(dateStr: string): string {
  return new Date(dateStr).toISOString()
}

export function getInitials(nom: string, prenom: string): string {
  return `${prenom[0] ?? ''}${nom[0] ?? ''}`.toUpperCase()
}

export function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as { response?: { data?: { detail?: string | unknown[] } } }
    const detail = axiosError.response?.data?.detail
    if (typeof detail === 'string') return detail
    if (Array.isArray(detail) && detail.length > 0) {
      const first = detail[0] as { msg?: string }
      return first.msg ?? 'Erreur de validation'
    }
  }
  if (error instanceof Error) return error.message
  return 'Une erreur est survenue'
}

export function isPlanLimitError(error: unknown): boolean {
  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as { response?: { data?: { code?: string } } }
    return axiosError.response?.data?.code === 'PLAN_LIMIT_REACHED'
  }
  return false
}

/** Concatène des classes conditionnelles. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

/** Formate un nombre en français, sans devise. */
export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/** Formate un montant en version courte : 7,2 M · 850 k. */
export function formatCompact(amount: number): string {
  const abs = Math.abs(amount)
  if (abs >= 1_000_000) return `${formatNumber(amount / 1_000_000, 1)} M`
  if (abs >= 10_000) return `${formatNumber(amount / 1000)} k`
  return formatNumber(amount)
}

/** Date courte pour les tableaux : 12 mai. */
export function formatDateShort(dateStr: string): string {
  return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short' }).format(
    new Date(dateStr)
  )
}
