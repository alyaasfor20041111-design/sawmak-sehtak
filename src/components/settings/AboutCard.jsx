import { IconHeartbeat, IconShieldLock } from '@tabler/icons-react'
import Logo from '../Logo'
import { version } from '../../../package.json'

const NOTES = [
  { icon: IconHeartbeat, title: 'تنبيه صحي', text: 'التطبيق للمتابعة فقط ولا يغني عن استشارة الطبيب. إذا كان لديك حالة صحية أو حمل أو رضاعة، استشر طبيبك قبل البدء.' },
  { icon: IconShieldLock, title: 'الخصوصية', text: 'بياناتك محفوظة على جهازك فقط، ولا تُرسل إلى أي مكان.' },
]

export default function AboutCard() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-1 text-center">
        <div className="grid size-20 place-items-center rounded-3xl bg-wine">
          <Logo size={62} gold />
        </div>
        <p className="mt-2 font-display text-xl leading-relaxed">صومك صحتك</p>
        <p className="text-sm text-muted">الإصدار {version}</p>
      </div>
      <p className="rounded-3xl border border-line bg-surface p-4 text-sm leading-relaxed">تطبيق عربي يساعدك على متابعة صيامك المتقطع: مؤقت، وسجل، وإحصائيات.</p>
      {NOTES.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex gap-3 rounded-3xl border border-line bg-surface p-4">
          <Icon size={20} stroke={1.8} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
          <div>
            <p className="font-medium">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        </div>
      ))}
      <p className="text-center text-sm text-muted">تصميم وتطوير: عليا عصفور</p>
    </div>
  )
}
