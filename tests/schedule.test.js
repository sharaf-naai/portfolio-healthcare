import { test } from 'node:test'
import assert from 'node:assert/strict'
import { seed } from '../client/src/services/seed.ts'
import { slots, nextVisit, canUpdate } from '../client/src/services/schedule.ts'

const now = new Date(2030, 11, 30, 10)
const {specialists, patients, visits} = seed(now)
test('demo records have valid references, working hours and no duplicate slots', () => {
  assert.equal(patients.length, 30)
  assert.equal(visits.length, 60)
  for (const specialty of ['Psychologists','Mental Coaches']) {
    assert.equal(specialists.filter(s => s.speciality === specialty).length, 8)
  }
  const reserved = new Set()
  for (const v of visits) {
    assert.ok(patients.some(p => p.id === v.patientId))
    const doc = specialists.find(s => s.id === v.specialistId)
    const date = new Date(v.time)
    assert.ok(doc.days.includes(date.getDay()) && date.getHours() >= doc.start && date.getHours() < doc.end)
    const key = v.specialistId + ':' + v.time
    assert.ok(!reserved.has(key))
    reserved.add(key)
  }
})
test('only open future hours can be selected, cancellation releases the slot', () => {
  const doc = specialists[0]
  const time = new Date(2030,11,30,11).getTime()
  const visit = {time, patientId:'p0', specialistId:doc.id, status:'Scheduled'}
  const today = (records,patient = 'p1') => slots(doc, records, patient, now)[0].times
  assert.equal(today([])[0],time)
  assert.ok(!today([visit]).includes(time))
  assert.ok(!today([{...visit,specialistId:'other'}], 'p0').includes(time))
  assert.ok(today([{...visit,status:'Cancelled'}]).includes(time))
  assert.ok(slots({...doc, active:false},[],undefined,now).every(day => !day.times.length))
  assert.equal(nextVisit([{...visit,time:0},{...visit,time:time+1000},visit],now.getTime()),visit)
})

test('demo payment is limited to the owner, once per scheduled visit', () => {
  const visit = visits[0]
  const owner = { role:'patient', id:visit.patientId }
  for (const payment of ['Credit card','PayPal']) {
    assert.ok(canUpdate(owner, visit, {payment}))
    assert.ok(!canUpdate(owner, {...visit, payment}, {payment}))
    assert.ok(!canUpdate(owner, {...visit, status:'Cancelled'}, {payment}))
    assert.ok(!canUpdate({...owner, id:'another'}, visit, {payment}))
    assert.ok(!canUpdate({role:'admin', id:'admin'}, visit, {payment}))
    assert.ok(!canUpdate(null, visit, {payment}))
  }
  const complete = {status:'Completed'}
  assert.ok(!canUpdate(owner, visit, complete))
  assert.ok(canUpdate({role:'specialist',id:visit.specialistId}, visit, complete))
  assert.ok(!canUpdate({role:'specialist',id:'other'}, visit, complete))
})
