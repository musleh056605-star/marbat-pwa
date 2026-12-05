import { useState } from 'react'
import { useAuth, type Role } from '../context/AuthContext'
import { L } from '../lib/i18n'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const DEMO_ROLES: { role: Role; labelKey: 'role_horse_owner' | 'role_stable_owner' | 'role_staff' | 'role_trainer' | 'role_super_admin' }[] = [
  { role: 'horse_owner', labelKey: 'role_horse_owner' },
  { role: 'stable_owner', labelKey: 'role_stable_owner' },
  { role: 'staff', labelKey: 'role_staff' },
  { role: 'trainer', labelKey: 'role_trainer' },
  { role: 'super_admin', labelKey: 'role_super_admin' },
]

export function LoginPage() {
  const { login, loginAsDemo, language, setLanguage } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email.trim(), password)
    } catch {
      setError(language === 'ar' ? 'بيانات الدخول غير صحيحة' : 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <div className="bg-brown pt-16 pb-12 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,#C6A15B,transparent_50%)]" />
        <div className="relative">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center">
            <span className="text-3xl font-serif text-gold">م</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-white tracking-wide">
            {L('appName', language)}
          </h1>
          <p className="text-gold/90 mt-1 text-sm">{L('appSubtitle', language)}</p>
        </div>
      </div>

      <div className="flex-1 -mt-6 px-5 pb-8">
        <Card className="shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-ink">{L('welcomeBack', language)}</h2>
              <p className="text-sm text-muted mt-0.5">{L('signInSubtitle', language)}</p>
            </div>
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="text-sm font-medium text-gold px-3 py-1.5 rounded-full bg-sand"
            >
              {language === 'ar' ? 'EN' : 'عربي'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                {L('email', language)}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="you@example.com"
                required
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                {L('password', language)}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
                dir="ltr"
              />
            </div>

            {error && (
              <p className="text-sm text-danger text-center">{error}</p>
            )}

            <Button type="submit" fullWidth disabled={loading}>
              {loading ? L('loading', language) : L('login', language)}
            </Button>
          </form>

          <p className="text-center text-sm text-muted mt-4">
            <button className="text-gold font-medium">{L('forgotPassword', language)}</button>
          </p>
        </Card>

        <div className="mt-6">
          <p className="text-center text-sm text-muted mb-3">{L('demoAccounts', language)}</p>
          <div className="grid grid-cols-1 gap-2">
            {DEMO_ROLES.map(({ role, labelKey }) => (
              <button
                key={role}
                onClick={() => loginAsDemo(role)}
                className="card flex items-center justify-between py-3 px-4 active:scale-[0.99] transition-transform"
              >
                <span className="font-medium text-ink">{L(labelKey, language)}</span>
                <span className="text-xs text-muted bg-sand px-2 py-0.5 rounded-full">
                  {L('demoBadge', language)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
