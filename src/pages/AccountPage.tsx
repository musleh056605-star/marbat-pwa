import { useAuth } from '../context/AuthContext'
import { L } from '../lib/i18n'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function AccountPage() {
  const { user, language, setLanguage, logout } = useAuth()

  return (
    <div className="px-5 pt-8 pb-24 space-y-5">
      <h1 className="text-2xl font-serif font-bold text-ink">{L('tab_account', language)}</h1>

      <Card className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-sand flex items-center justify-center text-xl font-serif text-gold font-bold">
          {user?.fullName.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-ink">{user?.fullName}</p>
          <p className="text-sm text-muted" dir="ltr">{user?.email}</p>
          <p className="text-xs text-gold mt-0.5">
            {L(`role_${user?.role}` as any, language)}
          </p>
        </div>
      </Card>

      <Card className="space-y-1 p-2">
        <button
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="w-full flex items-center justify-between px-3 py-3 rounded-2xl hover:bg-sand/50 transition"
        >
          <span className="font-medium text-ink">
            {language === 'ar' ? 'اللغة' : 'Language'}
          </span>
          <span className="text-sm text-gold font-medium">
            {language === 'ar' ? 'العربية' : 'English'}
          </span>
        </button>
      </Card>

      <Button variant="secondary" fullWidth onClick={logout}>
        {L('logout', language)}
      </Button>
    </div>
  )
}
