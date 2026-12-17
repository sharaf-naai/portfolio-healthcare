import type { Specialist, Visit, Session, Payment } from './model'

export function slots(specialist: Specialist, visits: Visit[], patientId?: string, now = new Date()) {
  const taken = new Set(visits.filter(v => v.status !== 'Cancelled' &&
    (v.specialistId === specialist.id || v.patientId === patientId)).map(v => v.time))
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now)
    date.setDate(now.getDate() + i)
    date.setHours(0, 0, 0, 0)
    const times: number[] = []
    if (specialist.active && specialist.days.includes(date.getDay())) {
      for (let hour = specialist.start; hour < specialist.end; hour++) {
        const time = new Date(date).setHours(hour)
        if (time > now.getTime() && !taken.has(time)) times.push(time)
      }
    }
    return { date, times }
  })
}

export function when(time: number) {
  return new Date(time).toLocaleString(undefined, { dateStyle:'medium', timeStyle:'short' })
}

export function clock(time: number) {
  return new Date(time).toLocaleTimeString(undefined, { hour:'2-digit', minute:'2-digit' })
}

export function nextVisit(visits: Visit[], now = Date.now()) {
  return visits.filter(v => v.status === 'Scheduled' && v.time >= now).sort((a,b) => a.time - b.time)[0]
}

export type VisitChange = { status: 'Completed' | 'Cancelled' } | { payment: Payment }

export function canUpdate(session: Session | null, visit: Visit, change: VisitChange) {
  if (!session || visit.status !== 'Scheduled') return false
  if (session.role === 'patient') {
    if (visit.patientId !== session.id) return false
    return 'payment' in change ? !visit.payment : change.status === 'Cancelled'
  }
  if ('payment' in change) return false
  return session.role === 'admin' ? change.status === 'Cancelled' : visit.specialistId === session.id
}
