'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { Spinner } from '@/components/ui/Spinner'

export default function HomePage() {
  const { user, isAuthenticated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login')
    } else if (user?.role === 'SUPERADMIN') {
      router.replace('/admin')
    } else if (user?.exploitation_id) {
      router.replace(`/exploitations/${user.exploitation_id}`)
    }
  }, [isAuthenticated, user, router])

  return (
    <div className="flex h-screen items-center justify-center">
      <Spinner size="lg" />
    </div>
  )
}
