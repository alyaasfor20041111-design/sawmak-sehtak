import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { IconClock, IconInfoCircle } from '@tabler/icons-react'
import Logo from '../components/Logo'
import Button from '../components/ui/Button'
import PlanCard from '../components/plans/PlanCard'
import CustomPlan from '../components/plans/CustomPlan'
import { PLANS, planName } from '../data/plans'
import { useFasting } from '../store/FastingProvider'

const isPreset = (fast) => PLANS.some((p) => p.fast === fast)

export default function Plans() {
  const { state, dispatch } = useFasting()
  const navigate = useNavigate()
  const back = useLocation().state?.back
  const [fast, setFast] = useState(state.plan.fast)
  const [custom, setCustom] = useState(isPreset(state.plan.fast) ? null : state.plan.fast)
  const [firstMeal, setFirstMeal] = useState(state.firstMeal)
  const [dialog, setDialog] = useState(false)

  const save = () => {
    dispatch({ type: 'setPlan', fast, firstMeal })
    navigate(back ?? '/', { replace: true })
  }

  return (
    <main className="animate-page mx-auto flex min-h-dvh max-w-[52rem] flex-col gap-5 px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:justify-center">
      <div className="hidden items-center gap-2.5 lg:flex">
        <Logo size={40} className="text-mark" />
        <span className="font-display text-lg">صومك صحتك</span>
      </div>
      <header>
        <h1 className="font-display text-2xl leading-relaxed lg:text-3xl">اختر خطتك</h1>
        <p className="text-sm text-muted">الرقم الأول ساعات الصيام، والثاني ساعات الأكل. يمكنك تغييرها في أي وقت.</p>
      </header>

      <div className="stagger grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PLANS.map((p) => (
          <PlanCard key={p.fast} title={planName(p.fast)} note={p.note} fast={p.fast} selected={fast === p.fast} onSelect={() => setFast(p.fast)} />
        ))}
        <PlanCard
          title={custom ? planName(custom) : 'مخصّصة'}
          note={custom ? 'خطتك المخصّصة' : 'اختر ساعاتك'}
          fast={custom}
          selected={!isPreset(fast)}
          onSelect={() => setDialog(true)}
        />
      </div>

      <label className="flex items-center gap-3 rounded-3xl border border-line bg-surface px-4 py-3">
        <IconClock size={22} stroke={1.8} className="text-muted" />
        <span className="flex-1">وقت أول وجبة</span>
        <input
          type="time"
          value={firstMeal}
          onChange={(e) => setFirstMeal(e.target.value || firstMeal)}
          className="rounded-xl bg-surface-2 px-3 py-1.5 font-num text-xl"
        />
      </label>

      <div className="flex-1 lg:hidden" />

      <p className="flex gap-2 text-sm leading-relaxed text-muted">
        <IconInfoCircle size={18} stroke={1.8} className="mt-0.5 shrink-0" />
        إذا كان لديك حالة صحية أو حمل أو رضاعة، استشر طبيبك قبل البدء.
      </p>

      <div className="flex gap-3 lg:w-md">
        <Button onClick={save} className="flex-1">
          {back ? 'حفظ' : 'متابعة'}
        </Button>
        <Button variant="outline" onClick={() => navigate(back ?? '/welcome')} className="flex-1">
          {back ? 'إلغاء' : 'رجوع'}
        </Button>
      </div>

      <CustomPlan
        open={dialog}
        initial={custom ?? 17}
        onClose={() => setDialog(false)}
        onConfirm={(h) => {
          setCustom(isPreset(h) ? null : h)
          setFast(h)
          setDialog(false)
        }}
      />
    </main>
  )
}
