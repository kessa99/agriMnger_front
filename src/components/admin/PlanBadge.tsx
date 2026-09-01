import { Badge } from '@/components/ui/Badge'
import { PlanCode } from '@/types/api'

const PLAN_VARIANT: Record<string, 'mute' | 'slate' | 'forest'> = {
  FREE: 'mute',
  PRO: 'slate',
  ENTERPRISE: 'forest',
}

export function PlanBadge({ code }: { code: PlanCode | string }) {
  return <Badge variant={PLAN_VARIANT[code] ?? 'mute'}>{code}</Badge>
}
