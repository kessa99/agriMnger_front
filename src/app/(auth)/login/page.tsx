import { AuthSplit } from '@/components/auth/AuthSplit'
import { LoginForm } from '@/components/auth/LoginForm'

export default function LoginPage() {
  return (
    <AuthSplit
      headline="Toute la campagne agricole dans un seul carnet."
      title="Connexion"
      subtitle="Accédez à votre exploitation."
    >
      <LoginForm />
    </AuthSplit>
  )
}
