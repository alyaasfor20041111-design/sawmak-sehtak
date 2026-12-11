export const PHRASES = {
  idle: ['كل رحلة تبدأ بخطوة، ابدأ صيامك الأول.', 'الاستمرار أهم من الكمال.', 'اختر خطتك، وابدأ عندما تكون مستعداً.'],
  start: ['بداية موفقة، كل ساعة تقرّبك من هدفك.', 'خطوة صغيرة اليوم، عادة جميلة غداً.', 'أنت أقوى مما تظن.'],
  middle: ['أنت تقوم بعمل رائع، استمر.', 'الصبر ساعات، والإنجاز يبقى.', 'ركّز على هدفك، الوقت يمضي لصالحك.'],
  late: ['تجاوزت أكثر من النصف، الهدف قريب.', 'القليل المتبقي هو الأجمل.', 'ما وصلت إليه يستحق أن تكمل.'],
  final: ['دقائق وتصل، لا تتوقف الآن.', 'خط النهاية أمامك.'],
  done: ['أتممت هدفك، أحسنت!', 'إنجاز جديد يضاف إلى سجلك.'],
  eat: ['استمتع بوجبتك على مهل.', 'لا تنسَ الماء خلال يومك.', 'كل يوم تلتزم فيه هو خطوة للأمام.'],
}

export function phaseOf(status) {
  if (status.mode === 'idle') return 'idle'
  if (status.mode === 'eat') return 'eat'
  if (status.remaining <= 0) return 'done'
  if (status.progress < 0.25) return 'start'
  if (status.progress < 0.6) return 'middle'
  if (status.progress < 0.9) return 'late'
  return 'final'
}

export function phraseFor(status, now) {
  const list = PHRASES[phaseOf(status)]
  const day = Math.floor((now - new Date(now).getTimezoneOffset() * 60_000) / 86_400_000)
  return list[day % list.length]
}

export function streakPhrase(streak) {
  if (streak >= 7) return `${streak} أيام متتالية، أسبوع كامل من الالتزام!`
  if (streak >= 3) return `${streak} أيام متتالية، استمر على هذا الطريق.`
  if (streak >= 1) return 'بداية سلسلة جميلة، حافظ عليها غداً.'
  return 'كل يوم جديد فرصة لبدء سلسلة.'
}
