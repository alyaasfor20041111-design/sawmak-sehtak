export function exportData(state, now = new Date()) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `sawmak-sehtak-${now.toISOString().slice(0, 10)}.json`
  link.click()
  URL.revokeObjectURL(url)
}
