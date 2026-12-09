export const PLANS = [
  { fast: 12, note: 'للبداية' },
  { fast: 14, note: 'خطوة أعلى' },
  { fast: 16, note: 'الأشهر' },
  { fast: 18, note: 'متقدّمة' },
  { fast: 20, note: 'متقدّمة جداً' },
]

export const CUSTOM_RANGE = { min: 12, max: 23 }

export const planName = (fast) => `${fast}:${24 - fast}`
