import { useSyncExternalStore } from 'react'
import { toast } from 'react-toastify'
import { seed } from './seed'
import type { DemoData, Patient, Role, Specialist, Visit, Session } from './model'
import { slots, canUpdate, type VisitChange } from './schedule'

const dataKey = 'mindcare.demo.v1'
const loginKey = 'mindcare.session'

function load<T>(key: string, fallback: T): T {
  try {
    const raw = (key === loginKey ? sessionStorage : localStorage).getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

let state = {
  data: load<DemoData | null>(dataKey, null) ?? seed(),
  session: load<Session | null>(loginKey, null)
}
const listeners = new Set<() => void>()
function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useDemo() {
  return useSyncExternalStore(subscribe, () => state)
}

function publish(data: DemoData, session = state.session) {
  state = { data, session }
  listeners.forEach(listener => listener())
}

window.addEventListener('storage', event => {
  if (event.key === dataKey) publish(load(dataKey, state.data))
})

function save(changes: Partial<DemoData>) {
  const data = { ...state.data, ...changes }
  try {
    localStorage.setItem(dataKey, JSON.stringify(data))
  } catch {
    toast.warning('Browser storage unavailable. Changes will last until reload.')
  }
  publish(data)
}

function signIn(session: Session | null) {
  try {
    if (session) sessionStorage.setItem(loginKey, JSON.stringify(session))
    else sessionStorage.removeItem(loginKey)
  } catch {
    toast.warning('Session storage unavailable. Sign in again after reload.')
  }
  publish(state.data, session)
}

export function logout() {
  signIn(null)
}

// Only registered demo accounts need a stored password verifier.
async function hash(password: string, id: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({
    name:'PBKDF2', salt:encoder.encode(id), iterations:600000, hash:'SHA-256'
  }, key, 256)
  return btoa(String.fromCharCode(...new Uint8Array(bits)))
}

export async function login(role: Role, username: string, password: string, name?: string) {
  const email = username.trim().toLowerCase()
  if (name !== undefined) {
    if (!name.trim()) throw new Error('Enter your name.')
    const id = crypto.randomUUID()
    const passwordHash = await hash(password, id)
    savePatient({ id, name:name.trim(), email, phone:'', passwordHash })
    signIn({role:'patient', id})
    return
  }
  if (role === 'patient') {
    const patient = state.data.patients.find(p => p.email === email || (email === 'patient' && p.id === 'p0'))
    if (patient && (patient.passwordHash ? await hash(password, patient.id) === patient.passwordHash : password === 'patient')) {
      return signIn({ role, id:patient.id })
    }
  } else if (username.trim() === role && password === role) {
    return signIn({ role, id:role === 'admin' ? 'admin' : 'maya' })
  }
  throw new Error('Check the username and password for this demo account.')
}

export function savePatient(patient: Patient) {
  const { patients } = state.data
  if (patients.some(p => p.id !== patient.id && p.email === patient.email)) throw new Error('This email is already registered.')
  save({ patients: [...patients.filter(p => p.id !== patient.id), patient] })
}

export function saveSpecialist(specialist: Specialist) {
  const { specialists } = state.data
  const exists = specialists.some(s => s.id === specialist.id)
  save({ specialists: exists ? specialists.map(s => s.id === specialist.id ? specialist : s) : [...specialists, specialist] })
}

export function book(specialistId: string, time: number) {
  const { session, data } = state
  const specialist = data.specialists.find(s => s.id === specialistId)
  if (session?.role !== 'patient' || !specialist ||
      !slots(specialist, data.visits, session.id).some(day => day.times.includes(time))) return
  const visit: Visit = {
    id:crypto.randomUUID(), patientId:session.id, specialistId, time,
    fee:specialist.fee, status:'Scheduled'
  }
  save({ visits:[visit, ...data.visits] })
  return visit.id
}

export function updateVisit(id: string, change: VisitChange) {
  const { data, session } = state
  const visit = data.visits.find(v => v.id === id)
  if (!visit || !canUpdate(session, visit, change)) return false
  save({ visits:data.visits.map(v => v.id === id ? { ...v, ...change } : v) })
  return true
}
