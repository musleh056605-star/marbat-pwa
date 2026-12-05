import { useAuth } from '../context/AuthContext'
import { L } from '../lib/i18n'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function OwnerHomePage() {
  const { user, language } = useAuth()

  return (
    <div className="pb-24">
      <div className="relative h-56 bg-brown overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brown via-brown/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#C6A15B33,transparent_60%)]" />
        <div className="relative z-20 h-full flex flex-col justify-end px-5 pb-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-gold/30 border border-gold flex items-center justify-center">
              <span className="text-gold text-sm font-serif font-bold">م</span>
            </div>
            <span className="text-gold text-sm font-medium">{L('appName', language)}</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-white">
            {L('greeting', language)}، {user?.fullName.split(' ')[0]}
          </h1>
          <p className="text-white/70 text-sm mt-0.5">مربط النخبة · الرياض</p>
        </div>
      </div>

      <div className="px-5 -mt-4 space-y-4 relative z-30">
        <Card>
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">
                {L('activeBoarding', language)}
              </p>
              <p className="text-lg font-semibold text-ink mt-0.5">نَجْمَة</p>
            </div>
            <span className="text-xs font-medium bg-success/10 text-success px-2.5 py-1 rounded-full">
              نشط
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted mb-3">
            <span>{L('room', language)} 12</span>
            <span>•</span>
            <span>18 {L('daysLeft', language)}</span>
          </div>
          <div className="h-2 bg-sand rounded-full overflow-hidden">
            <div className="h-full w-[70%] bg-success rounded-full" />
          </div>
        </Card>

        <Button fullWidth className="text-base">
          {L('prepareHorse', language)}
        </Button>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-ink">{L('myHorses', language)}</h2>
            <button className="text-sm text-gold font-medium">عرض الكل</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
            {['نَجْمَة', 'صَقْر', 'بَرْق', 'رِيم'].map((name) => (
              <div key={name} className="flex-shrink-0 w-28 card p-0 overflow-hidden">
                <div className="h-24 bg-sand flex items-center justify-center">
                  <span className="text-3xl opacity-40">🐴</span>
                </div>
                <div className="p-2.5 text-center">
                  <p className="text-sm font-medium text-ink truncate">{name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Card className="text-center py-4 active:scale-[0.98] transition-transform cursor-pointer">
            <div className="w-10 h-10 mx-auto mb-2 rounded-2xl bg-sand flex items-center justify-center text-gold text-lg">📋</div>
            <p className="text-sm font-medium text-ink">{L('tab_requests', language)}</p>
          </Card>
          <Card className="text-center py-4 active:scale-[0.98] transition-transform cursor-pointer">
            <div className="w-10 h-10 mx-auto mb-2 rounded-2xl bg-sand flex items-center justify-center text-gold text-lg">📍</div>
            <p className="text-sm font-medium text-ink">{L('tab_directory', language)}</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
