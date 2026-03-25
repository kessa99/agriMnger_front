'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/hooks/useAuth'
import { useUiStore } from '@/store/uiStore'
import { getErrorMessage } from '@/lib/utils'
import { Spinner } from '@/components/ui/Spinner'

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

  const field = (
    name: keyof FormData,
    label: string,
    type = 'text',
    placeholder?: string
  ) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        {...register(name)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      {errors[name] && (
        <p className="mt-1 text-xs text-red-500">{errors[name]?.message}</p>
      )}
    </div>
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
        Exploitation
      </p>
      {field('exploitation_nom', "Nom de l'exploitation", 'text', 'Ferme Koffi')}
      {field(
        'exploitation_localisation',
        'Localisation',
        'text',
        'Abidjan, Côte d\'Ivoire'
      )}
      {field('superficie_totale', 'Superficie totale (ha)', 'number', '25.5')}

      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 pt-2">
        Gestionnaire
      </p>
      <div className="grid grid-cols-2 gap-3">
        {field('prenom', 'Prénom', 'text', 'Jean')}
        {field('nom', 'Nom', 'text', 'Koffi')}
      </div>
      {field('email', 'Email', 'email', 'jean@ferme.com')}
      {field('password', 'Mot de passe', 'password')}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
      >
        {isSubmitting && <Spinner size="sm" />}
        Créer mon exploitation
      </button>
    </form>
  )
}
