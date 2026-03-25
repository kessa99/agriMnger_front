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
