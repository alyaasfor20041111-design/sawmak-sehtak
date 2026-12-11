import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconChevronLeft, IconClock, IconDownload, IconInfoCircle, IconLayoutGrid, IconTrash } from '@tabler/icons-react'
import PageHeader from '../components/ui/PageHeader'
import Segmented from '../components/ui/Segmented'
import { SettingsGroup, SettingsRow } from '../components/settings/SettingsGroup'
import AboutCard from '../components/settings/AboutCard'
import ResetDialog from '../components/settings/ResetDialog'
import NotificationSettings from '../components/notifications/NotificationSettings'
import useTheme from '../hooks/useTheme'
import { useFasting } from '../store/FastingProvider'
import { planName } from '../data/plans'
import { exportData } from '../utils/exportData'
import { clockToday, dayPeriod, formatTime } from '../utils/time'

const THEMES = [
  { id: 'light', label: 'فاتح' },
  { id: 'dark', label: 'غامق' },
  { id: 'system', label: 'تلقائي' },
]

const chevron = <IconChevronLeft size={18} stroke={1.8} className="text-muted" aria-hidden="true" />

export default function Settings() {
  const { state, dispatch } = useFasting()
  const [theme, setTheme] = useTheme()
  const [resetting, setResetting] = useState(false)
  const navigate = useNavigate()
  const meal = clockToday(state.firstMeal)

  const reset = () => {
    dispatch({ type: 'reset' })
    navigate('/welcome', { replace: true })
  }

  return (
    <>
      <PageHeader title="الإعدادات" />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="flex flex-col gap-6">
          <SettingsGroup title="الخطة">
            <SettingsRow as={Link} to="/plans" state={{ back: '/settings' }} icon={IconLayoutGrid} label="الخطة" value={<><span className="font-num text-xl">{planName(state.plan.fast)}</span>{chevron}</>} />
            <SettingsRow as={Link} to="/plans" state={{ back: '/settings' }} icon={IconClock} label="وقت أول وجبة" value={<><span className="font-num text-xl">{formatTime(meal)}</span><span className="text-sm text-muted">{dayPeriod(meal)}</span>{chevron}</>} />
          </SettingsGroup>

          <NotificationSettings />

          <section className="flex flex-col gap-2">
            <h2 className="px-1 text-sm text-muted">المظهر</h2>
            <Segmented label="المظهر" options={THEMES} value={theme} onChange={setTheme} />
            <p className="px-1 text-xs text-muted">«تلقائي» يتبع إعداد جهازك.</p>
          </section>

          <SettingsGroup title="البيانات">
            <SettingsRow as="button" type="button" onClick={() => exportData(state)} icon={IconDownload} label="تصدير بياناتي" value={<span className="text-sm text-muted">ملف JSON</span>} />
            <SettingsRow as={Link} to="/settings/about" icon={IconInfoCircle} label="عن التطبيق" value={chevron} className="lg:hidden" />
            <SettingsRow as="button" type="button" onClick={() => setResetting(true)} icon={IconTrash} label="حذف كل البيانات" className="text-red-700 dark:text-red-300" />
          </SettingsGroup>
        </div>

        <aside aria-label="عن التطبيق" className="hidden lg:block">
          <h2 className="mb-2 px-1 text-sm text-muted">عن التطبيق</h2>
          <AboutCard />
        </aside>
      </div>
      <ResetDialog open={resetting} onClose={() => setResetting(false)} onConfirm={reset} />
    </>
  )
}
