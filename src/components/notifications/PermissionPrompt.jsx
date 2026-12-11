import { IconBell } from '@tabler/icons-react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'

export default function PermissionPrompt({ open, onAllow, onLater }) {
  return (
    <Dialog open={open} label="تفعيل التنبيهات" onClose={onLater}>
      <div className="mx-auto grid size-20 place-items-center rounded-3xl bg-chip text-chip-ink">
        <IconBell size={38} stroke={1.8} aria-hidden="true" />
      </div>
      <div className="text-center">
        <h2 className="font-display text-xl leading-relaxed">فعّل التنبيهات</h2>
        <p className="mt-1 leading-relaxed text-muted">لنذكّرك عند بداية الصيام ونهايته. يمكنك تغييرها لاحقاً من الإعدادات.</p>
      </div>
      <div className="flex flex-col gap-3">
        <Button onClick={onAllow}>السماح بالتنبيهات</Button>
        <Button variant="outline" onClick={onLater}>
          لاحقاً
        </Button>
      </div>
    </Dialog>
  )
}
