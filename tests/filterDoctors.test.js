import assert from 'node:assert/strict'
import { test } from 'node:test'
import { filterDoctors } from '../client/src/services/filterDoctors.ts'

test('directory combines specialty with case-insensitive name, focus and profile searches', () => {
  const psychologist = { name:'Dr. Maya Reed', speciality:'Psychologists', about:'Managing stress' }
  const coach = { name:'Leo Martin', speciality:'Mental Coaches', focus:'Stress and performance' }
  const doctors = [psychologist, coach]
  assert.deepEqual(filterDoctors(doctors, undefined, ''), doctors)
  assert.deepEqual(filterDoctors(doctors, undefined, ' MAYA '), [psychologist])
  assert.deepEqual(filterDoctors(doctors, undefined, 'mental coach'), [coach])
  assert.deepEqual(filterDoctors(doctors, 'Mental Coaches', 'stress'), [coach])
  assert.deepEqual(filterDoctors(doctors, 'Psychologists', 'stress'), [psychologist])
  assert.deepEqual(filterDoctors(doctors, 'Mental Coaches', 'Maya'), [])
})
