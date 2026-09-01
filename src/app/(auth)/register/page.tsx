import { AuthSplit } from '@/components/auth/AuthSplit'
import { RegisterForm } from '@/components/auth/RegisterForm'

export default function RegisterPage() {
  return (
    <AuthSplit
      headline="Commencez à suivre votre campagne dès aujourd’hui."
      title="Créer une exploitation"
      subtitle="Quelques informations pour ouvrir votre carnet de campagne."
    >
      <RegisterForm />
    </AuthSplit>
  )
}
