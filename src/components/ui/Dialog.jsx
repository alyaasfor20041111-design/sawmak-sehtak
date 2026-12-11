import { useEffect, useRef } from 'react'
import { IconX } from '@tabler/icons-react'

export default function Dialog({ open, title, label, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={title || label}
      className="m-0 mt-auto w-full max-w-none rounded-t-[2rem] bg-bg p-0 text-ink backdrop:bg-night/55 sm:m-auto sm:max-w-md sm:rounded-[1.75rem] sm:border sm:border-line"
    >
      <div className="flex flex-col gap-5 px-5 pt-3 pb-[max(2rem,env(safe-area-inset-bottom))] sm:p-7">
        <span className="mx-auto h-1.5 w-11 rounded-full bg-track sm:hidden" />
        <div className="flex items-center justify-between">
          {title ? <h2 className="font-display text-xl leading-relaxed">{title}</h2> : <span />}
          <button type="button" onClick={onClose} aria-label="إغلاق" className="rounded-full p-1 text-muted hover:text-ink">
            <IconX size={22} stroke={1.8} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
