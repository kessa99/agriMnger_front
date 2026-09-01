'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { useUiStore } from '@/store/uiStore'
import { getErrorMessage } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Field'

const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
})

type FormData = z.infer<typeof schema>

export function LoginForm() {
  const { login } = useAuth()
  const { addToast } = useUiStore()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  async function onSubmit(data: FormData) {
    try {
      await login(data)
    } catch (err) {
      addToast({ type: 'error', message: getErrorMessage(err) })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Field label="Email" error={errors.email?.message}>
        <Input type="email" placeholder="aime@ferme.com" autoComplete="email" {...register('email')} />
      </Field>

      <Field label="Mot de passe" error={errors.password?.message}>
        <Input type="password" autoComplete="current-password" {...register('password')} />
      </Field>

      <Button type="submit" loading={isSubmitting} className="mt-1 py-3 text-sm">
        Se connecter
      </Button>

      <p className="text-center text-[13px] text-ink-muted">
        Pas encore de compte ?{' '}
        <Link href="/register" className="font-semibold text-forest hover:text-forest-deep">
          Créer une exploitation
        </Link>
      </p>
    </form>
  )
}
