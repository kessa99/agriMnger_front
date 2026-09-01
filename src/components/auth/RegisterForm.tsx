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
  exploitation_nom: z.string().min(2, 'Nom requis (min. 2 caractères)'),
  exploitation_localisation: z.string().min(2, 'Localisation requise'),
  superficie_totale: z.preprocess(
    (v) => parseFloat(String(v)),
    z.number().positive('Superficie doit être positive')
  ),
  nom: z.string().min(2, 'Nom requis'),
  prenom: z.string().min(2, 'Prénom requis'),
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Mot de passe : min. 8 caractères'),
})

type FormData = z.infer<typeof schema>

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
      {children}
    </p>
  )
}

export function RegisterForm() {
  const { register: registerUser } = useAuth()
  const { addToast } = useUiStore()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) as never })

  async function onSubmit(data: FormData) {
    try {
      await registerUser(data)
    } catch (err) {
      addToast({ type: 'error', message: getErrorMessage(err) })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <SectionLabel>Exploitation</SectionLabel>

      <Field label="Nom de l'exploitation" error={errors.exploitation_nom?.message}>
        <Input placeholder="Ferme de Ngoundiane" {...register('exploitation_nom')} />
      </Field>

      <Field label="Localisation" error={errors.exploitation_localisation?.message}>
        <Input placeholder="Thiès, Sénégal" {...register('exploitation_localisation')} />
      </Field>

      <Field label="Superficie totale (ha)" error={errors.superficie_totale?.message}>
        <Input type="number" step="0.01" placeholder="18.4" {...register('superficie_totale')} />
      </Field>

      <div className="mt-1">
        <SectionLabel>Gestionnaire</SectionLabel>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Prénom" error={errors.prenom?.message}>
          <Input placeholder="Aimé" {...register('prenom')} />
        </Field>
        <Field label="Nom" error={errors.nom?.message}>
          <Input placeholder="Diallo" {...register('nom')} />
        </Field>
      </div>

      <Field label="Email" error={errors.email?.message}>
        <Input type="email" placeholder="aime@ferme.com" autoComplete="email" {...register('email')} />
      </Field>

      <Field label="Mot de passe" error={errors.password?.message} hint="8 caractères minimum">
        <Input type="password" autoComplete="new-password" {...register('password')} />
      </Field>

      <Button type="submit" loading={isSubmitting} className="mt-1 py-3 text-sm">
        Créer mon exploitation
      </Button>

      <p className="text-center text-[13px] text-ink-muted">
        Déjà un compte ?{' '}
        <Link href="/login" className="font-semibold text-forest hover:text-forest-deep">
          Se connecter
        </Link>
      </p>
    </form>
  )
}
