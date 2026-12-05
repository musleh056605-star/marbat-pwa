import { useAuth } from '../context/AuthContext'
import { L } from '../lib/i18n'
import { Card } from '../components/ui/Card'

const ROOM_STATUSES = [
  { id: 1, status: 'available' },
  { id: 2, status: 'occupied' },
  { id: 3, status: 'reserved' },
  { id: 4, status: 'available' },
  { id: 5, status: 'occupied' },
  { id: 6, status: 'maintenance' },
  { id: 7, status: 'available' },
  { id: 8, status: 'occupied' },
  { id: 9, status: 'reserved' },
  { id: 10, status: 'available' },
  { id: 11, status: 'occupied' },
  { id: 12, status: 'available' },
]

const statusColor: Record<string, string> = {
  available: 'bg-success',
  occupied: 'bg-danger',
  reserved: 'bg-info',
  maintenance: 'bg-warning',
}

export function StableDashboardPage() {
  const { language } = useAuth()

  return (
    <div className="pb-24 px-5 pt-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-serif font-bold text-ink">
          {L('stableDashboard', language)}
        </h1>
        <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold flex items-center justify-center">
          <span className="text-gold text-sm font-serif font-bold">م</span>
        </div>
      </div>

      <Card className="bg-brown text-white border-0">
        <p className="text-sm text-white/70">{L('monthlyRevenue', language)}</p>
        <p className="text-3xl font-serif font-bold mt-1 tracking-tight">
          48,600 <span className="text-lg font-sans font-normal text-gold">ر.س</span>
        </p>
        <div className="mt-4 flex items-end gap-1.5 h-12">
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gold/80" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-white/50 mt-1">
          <span>سبت</span><span>أحد</span><span>إثن</span><span>ثلا</span><span>أرب</span><span>خمي</span><span>جمع</span>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card className="text-center">
          <p className="text-xs text-muted mb-1">{L('occupancy', language)}</p>
          <p className="text-3xl font-serif font-bold text-ink">67%</p>
          <div className="mt-2 h-1.5 bg-sand rounded-full overflow-hidden">
            <div className="h-full w-[67%] bg-success rounded-full" />
          </div>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-muted mb-1">الغرف</p>
          <p className="text-3xl font-serif font-bold text-ink">
            8<span className="text-lg text-muted font-sans">/12</span>
          </p>
          <p className="text-xs text-muted mt-1">مشغولة</p>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-ink mb-3">{L('roomsMap', language)}</h3>
        <div className="grid grid-cols-4 gap-2">
          {ROOM_STATUSES.map((r) => (
            <div
              key={r.id}
              className={`aspect-square rounded-xl ${statusColor[r.status]} flex items-center justify-center text-white text-xs font-medium opacity-90`}
            >
              {r.id}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-4 text-xs">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-success" /> {L('available', language)}</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-danger" /> {L('occupied', language)}</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-info" /> {L('reserved', language)}</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-warning" /> {L('maintenance', language)}</span>
        </div>
      </Card>
    </div>
  )
}
