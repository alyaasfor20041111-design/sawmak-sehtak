import { Link } from 'react-router-dom'
import { IconBell, IconChartBar, IconLock, IconStopwatch } from '@tabler/icons-react'
import Logo from '../components/Logo'

const FEATURES = [
  { icon: IconStopwatch, title: 'مؤقت واضح', text: 'اعرف أين وصلت في صيامك بنظرة واحدة.' },
  { icon: IconBell, title: 'تذكير في وقته', text: 'تنبيه عند بداية الصيام ونهايته.' },
  { icon: IconChartBar, title: 'سجل وإحصائيات', text: 'تابع تقدّمك يوماً بيوم.' },
]

export default function Welcome() {
  return (
    <main className="flex min-h-dvh flex-col lg:flex-row">
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-12 text-center lg:max-w-xl lg:bg-[radial-gradient(500px_400px_at_50%_40%,#7a2038,#5a1428_60%,#3a0b19)] lg:text-pearl">
        <div className="grid size-33 place-items-center rounded-[2rem] bg-wine lg:hidden">
          <Logo size={100} gold animated />
        </div>
        <Logo size={260} gold animated className="hidden lg:block" />
        <h1 className="font-display text-4xl leading-normal lg:text-5xl">صومك صحتك</h1>
        <p className="text-lg text-muted lg:text-xl lg:text-powder">صيامك المتقطع، بالعربي</p>
      </div>

      <div className="flex flex-col gap-6 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:flex-1 lg:justify-center lg:px-20">
        <div className="hidden lg:block">
          <h2 className="font-display text-4xl leading-normal">أهلاً بك</h2>
          <p className="text-muted">كل ما تحتاجه لصيام متقطع منظّم، في مكان واحد.</p>
        </div>
        <ul className="stagger flex flex-col gap-4 lg:grid lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3.5 lg:flex-col lg:items-start lg:rounded-3xl lg:border lg:border-line lg:bg-surface lg:p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-chip text-chip-ink lg:size-12">
                <Icon size={22} stroke={1.8} />
              </span>
              <span>
                <span className="block font-medium">{title}</span>
                <span className="block text-sm leading-relaxed text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
        <Link
          to="/plans"
          className="rounded-2xl bg-accent px-5 py-4 text-center font-medium text-accent-ink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mark lg:w-80"
        >
          ابدأ
        </Link>
        <p className="flex items-center justify-center gap-1.5 text-sm text-muted lg:justify-start">
          <IconLock size={15} stroke={1.8} />
          بياناتك محفوظة على جهازك فقط
        </p>
      </div>
    </main>
  )
}
