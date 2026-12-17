import type { FormEvent } from 'react'
import { toast } from 'react-toastify'
import type { Specialist } from '../services/model'
import { saveSpecialist } from '../services/demo'
import { specialityData } from '../assets/assets'

export default function SpecialistForm({specialist, close}: {specialist?:Specialist; close?:()=>void}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name')).trim()
    const focus = String(fields.get('focus')).trim()
    const about = String(fields.get('about')).trim()
    if (!name || !focus || !about) return toast.error('Fill in the name, focus and description.')
    saveSpecialist({
      ...specialist || { id:crypto.randomUUID(), days:[1,2,3,4,5], start:9, end:17, active:true, portrait:0 },
      name, focus, about, speciality:String(fields.get('speciality')), fee:Number(fields.get('fee'))
    })
    toast.success('Specialist profile saved')
    close?.()
  }

  return <form className="panel stack max-w-3xl" onSubmit={submit}>
    <h1>{!close ? 'My profile' : specialist ? 'Edit specialist' : 'Add specialist'}</h1>
    <label>Full name<input name="name" defaultValue={specialist?.name} required maxLength={80} /></label>
    <label>Specialty<select name="speciality" defaultValue={specialist?.speciality}>
      {specialityData.map(s => <option key={s.speciality}>{s.speciality}</option>)}
    </select></label>
    <label>Focus<input name="focus" defaultValue={specialist?.focus} maxLength={100} required /></label>
    <label>About<textarea name="about" defaultValue={specialist?.about} rows={4} required maxLength={1500} /></label>
    <label>Fee per session (MAD)<input name="fee" type="number" min={1} max={100000} defaultValue={specialist?.fee} required /></label>
    <div className="row">
      <button className="pill primary">Save changes</button>
      {close && <button type="button" className="pill" onClick={close}>Cancel</button>}
    </div>
  </form>
}
