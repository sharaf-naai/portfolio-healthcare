export type Role = 'admin' | 'specialist' | 'patient'
export type Session = { role: Role; id: string }
export type Patient = {
  id: string
  name: string
  email: string
  phone: string
  passwordHash?: string
}
export type Specialist = {
  id: string
  name: string
  portrait: number
  speciality: string
  focus: string
  about: string
  fee: number
  active: boolean
  days: number[]
  start: number
  end: number
}
export type Payment = 'Credit card' | 'PayPal'
export type Visit = {
  id: string
  patientId: string
  specialistId: string
  time: number
  fee: number
  status: 'Scheduled' | 'Completed' | 'Cancelled'
  payment?: Payment
}
export type DemoData = {
  patients: Patient[]
  specialists: Specialist[]
  visits: Visit[]
}
