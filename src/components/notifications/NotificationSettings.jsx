import { IconBell } from '@tabler/icons-react'
import Switch from '../ui/Switch'
import { SettingsGroup } from '../settings/SettingsGroup'
import useNotificationPermission from '../../hooks/useNotificationPermission'
import { useFasting } from '../../store/FastingProvider'
import { REMINDERS } from '../../utils/notifications'

const NOTES = {
  unsupported: 'متصفحك لا يدعم التنبيهات. على الآيفون، أضف التطبيق إلى الشاشة الرئيسية أولاً ثم افتحه من هناك.',
  denied: 'التنبيهات محظورة لهذا الموقع. فعّلها من إعدادات المتصفح، ثم ارجع إلى هنا.',
}

export default function NotificationSettings() {
  const { state, dispatch } = useFasting()
  const [permission, request] = useNotificationPermission()
  const granted = permission === 'granted'

  return (
    <SettingsGroup title="التنبيهات">
      {permission === 'default' && (
        <div className="flex items-center gap-3 border-b border-line py-4">
          <IconBell size={20} stroke={1.8} className="shrink-0 text-muted" aria-hidden="true" />
          <span className="flex-1 text-sm text-muted">التنبيهات غير مفعّلة بعد.</span>
          <button type="button" onClick={() => request().then(() => dispatch({ type: 'notifyAsked' }))} className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-accent-ink">
            تفعيل
          </button>
        </div>
      )}
      {NOTES[permission] && <p className="border-b border-line py-4 text-sm leading-relaxed text-muted">{NOTES[permission]}</p>}
      {REMINDERS.map((r) => (
        <div key={r.key} className="flex items-center gap-3 border-b border-line py-4 last:border-0">
          <div className="flex-1">
            <p>{r.label}</p>
            <p className="text-xs text-muted">{r.note}</p>
          </div>
          <Switch label={r.label} checked={state.notifications[r.key]} disabled={!granted} onChange={(value) => dispatch({ type: 'setNotification', key: r.key, value })} />
        </div>
      ))}
    </SettingsGroup>
  )
}
