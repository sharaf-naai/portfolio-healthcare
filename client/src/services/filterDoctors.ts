import type { Specialist } from './model'

export function filterDoctors(doctors: Specialist[], speciality: string | undefined, search: string) {
  const query = search.trim().toLowerCase()
  return doctors.filter(doc =>
    (!speciality || doc.speciality === speciality) &&
    [doc.name, doc.speciality, doc.focus, doc.about].some(field => field?.toLowerCase().includes(query))
  )
}
