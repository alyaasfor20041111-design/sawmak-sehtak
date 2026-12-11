import { Link } from 'react-router-dom'
import { IconArrowRight } from '@tabler/icons-react'
import AboutCard from '../components/settings/AboutCard'

export default function About() {
  return (
    <>
      <header className="mb-6 flex min-h-16 items-center gap-2">
        <Link to="/settings" aria-label="رجوع إلى الإعدادات" className="grid size-10 place-items-center rounded-full hover:bg-surface-2">
          <IconArrowRight size={22} stroke={2} />
        </Link>
        <h1 className="font-display text-2xl leading-relaxed">عن التطبيق</h1>
      </header>
      <div className="mx-auto max-w-md">
        <AboutCard />
      </div>
    </>
  )
}
