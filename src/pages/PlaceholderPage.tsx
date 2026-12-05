import { useAuth } from '../context/AuthContext'
import { L, type DictKey } from '../lib/i18n'

interface Props {
  titleKey: DictKey
}

export function PlaceholderPage({ titleKey }: Props) {
  const { language } = useAuth()
  return (
    <div className="min-h-[60dvh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-16 h-16 rounded-3xl bg-sand flex items-center justify-center mb-4 text-2xl">
        🚧
      </div>
      <h1 className="text-xl font-semibold text-ink">{L(titleKey, language)}</h1>
      <p className="text-muted text-sm mt-2">
        {language === 'ar' ? 'هذه الشاشة قيد التطوير' : 'This screen is under development'}
      </p>
    </div>
  )
}
