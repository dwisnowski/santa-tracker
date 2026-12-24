import { formatInTimeZone } from 'date-fns-tz'
import { fromZonedTime } from 'date-fns-tz'

/** Local midnight Dec 25 — Santa's window for this timezone (Dec 24→25 night). */
export function christmasVisitInstant(timeZone: string, now: Date = new Date()): Date {
  const y = now.getFullYear()
  let visit = fromZonedTime(`${y}-12-25T00:00:00`, timeZone)
  if (now.getTime() > visit.getTime() + 60_000) {
    visit = fromZonedTime(`${y + 1}-12-25T00:00:00`, timeZone)
  }
  return visit
}

export function lastChristmasVisitInstant(timeZone: string, now: Date = new Date()): Date {
  const y = now.getFullYear()
  const thisYear = fromZonedTime(`${y}-12-25T00:00:00`, timeZone)
  if (now.getTime() >= thisYear.getTime()) return thisYear
  return fromZonedTime(`${y - 1}-12-25T00:00:00`, timeZone)
}

export type ArrivalStatus =
  | { kind: 'countdown'; target: Date; msRemaining: number }
  | { kind: 'visited'; at: Date }

export function getArrivalStatus(timeZone: string, now: Date = new Date()): ArrivalStatus {
  const y = now.getFullYear()
  const visitThisYear = fromZonedTime(`${y}-12-25T00:00:00`, timeZone)
  const windowEnd = visitThisYear.getTime() + 24 * 60 * 60 * 1000

  if (now.getTime() < visitThisYear.getTime()) {
    return {
      kind: 'countdown',
      target: visitThisYear,
      msRemaining: visitThisYear.getTime() - now.getTime(),
    }
  }
  if (now.getTime() < windowEnd) {
    return { kind: 'visited', at: visitThisYear }
  }
  const next = fromZonedTime(`${y + 1}-12-25T00:00:00`, timeZone)
  return {
    kind: 'countdown',
    target: next,
    msRemaining: next.getTime() - now.getTime(),
  }
}

export function formatCountdownParts(ms: number): { h: number; m: number; s: number } {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  return { h, m, s }
}

export function formatVisitLocal(at: Date, timeZone: string): string {
  const local = formatInTimeZone(at, timeZone, 'EEE, MMM d, yyyy · h:mm a')
  return `${local} (${shortTzLabel(timeZone)})`
}

function shortTzLabel(timeZone: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'short',
    }).formatToParts(new Date())
    return parts.find((p) => p.type === 'timeZoneName')?.value ?? timeZone
  } catch {
    return timeZone
  }
}

export const TIMEZONE_CHOICES = [
  { id: 'America/Chicago', label: 'Central (Chicago)' },
  { id: 'America/New_York', label: 'Eastern' },
  { id: 'America/Denver', label: 'Mountain' },
  { id: 'America/Los_Angeles', label: 'Pacific' },
  { id: 'America/Anchorage', label: 'Alaska' },
  { id: 'Pacific/Honolulu', label: 'Hawaii' },
  { id: 'Europe/London', label: 'London' },
  { id: 'Europe/Paris', label: 'Central Europe' },
  { id: 'Asia/Tokyo', label: 'Tokyo' },
  { id: 'Australia/Sydney', label: 'Sydney' },
  { id: 'UTC', label: 'UTC' },
] as const

export const DEFAULT_TIMEZONE = 'America/Chicago'