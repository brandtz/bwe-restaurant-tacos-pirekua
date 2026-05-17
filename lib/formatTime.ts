export function formatPickupWindow(minLeadMinutes: number): string {
  const high = minLeadMinutes + 5
  return `Ready in ${minLeadMinutes}–${high} minutes`
}

export function formatHourClock(time24: string): string {
  const [h, m] = time24.split(':').map(Number)
  if (h === undefined || m === undefined) return time24
  const meridian = h >= 12 ? 'pm' : 'am'
  const h12 = ((h + 11) % 12) + 1
  return `${h12}:${String(m).padStart(2, '0')}${meridian}`
}
