import type { DemoData, Specialist, Visit } from './model'

const profiles = [
  {
    id:'maya', name:'Dr. Maya Reed', portrait:2, speciality:'Psychologists',
    focus:'Anxiety and stress', about:'Explore everyday sources of worry and practice ways to manage stress at work and at home.'
  },
  {
    id:'noah', name:'Noah Ellis', portrait:6, speciality:'Mental Coaches',
    focus:'Motivation and habits', about:'Turn a personal goal into small, repeatable steps and plan how to get back on track after a setback.'
  },
  {
    id:'adam', name:'Dr. Adam Brooks', portrait:1, speciality:'Psychologists',
    focus:'Relationships and communication', about:'Explore patterns in close relationships and practice listening, setting boundaries and managing conflict.'
  },
  {
    id:'lina', name:'Lina Cole', portrait:5, speciality:'Mental Coaches',
    focus:'Confidence and self-esteem', about:'Identify your strengths and practice speaking up in situations that feel challenging.'
  },
  {
    id:'james', name:'Dr. James Wells', portrait:7, speciality:'Psychologists',
    focus:'Sleep and burnout', about:'Look at how daily demands affect rest and explore ways to build a more sustainable routine.'
  },
  {
    id:'leo', name:'Leo Martin', portrait:8, speciality:'Mental Coaches',
    focus:'Focus and performance', about:'Plan for distractions, set priorities and build a repeatable routine for high-pressure days.'
  },
  {
    id:'nora', name:'Dr. Nora Lane', portrait:9, speciality:'Psychologists',
    focus:'Grief and life transitions', about:'Make space for loss and explore how changes in family, work or home life affect your sense of identity.'
  },
  {
    id:'sam', name:'Sam Parker', portrait:3, speciality:'Mental Coaches',
    focus:'Career and work-life balance', about:'Clarify what matters in your work and set practical boundaries around your time and energy.'
  },
  {
    id:'isaac', name:'Dr. Isaac Chen', portrait:4, speciality:'Psychologists',
    focus:'Social anxiety', about:'Explore what makes social situations difficult and practice ways to take part at your own pace.'
  },
  {
    id:'ben', name:'Ben Lee', portrait:10, speciality:'Mental Coaches',
    focus:'Time management', about:'Make room for important work and rest by building a weekly plan around your priorities.'
  },
  {
    id:'rose', name:'Dr. Rose Bell', portrait:11, speciality:'Psychologists',
    focus:'Family dynamics', about:'Look at recurring family patterns and explore ways to talk through disagreements.'
  },
  {
    id:'alex', name:'Alex Stone', portrait:12, speciality:'Mental Coaches',
    focus:'Leadership and teamwork', about:'Practice giving feedback and preparing for challenging conversations at work.'
  },
  {
    id:'jade', name:'Dr. Jade Kim', portrait:13, speciality:'Psychologists',
    focus:'Mood and emotional regulation', about:'Notice shifts in mood, identify triggers and explore practical coping strategies.'
  },
  {
    id:'owen', name:'Owen Hart', portrait:14, speciality:'Mental Coaches',
    focus:'Study skills', about:'Build a study schedule and try different ways to stay focused during exams.'
  },
  {
    id:'sara', name:'Dr. Sara Blake', portrait:15, speciality:'Psychologists',
    focus:'Parenting and stress', about:'Talk through the demands of caring for others and finding support for yourself.'
  },
  {
    id:'remy', name:'Remy Hill', portrait:0, speciality:'Mental Coaches',
    focus:'Creative goals', about:'Break a creative project into manageable milestones and work through blocks.'
  }
]

const names = [
  'Jamie Taylor','Morgan Gray','Drew Lin','Ari Shah','Terry James','Mia Wells',
  'Riley Lane','Sasha King','Jordan Fox','Sky Brooks','Ivy Dunn','Charlie Hughes',
  'Lee Ross','Casey Grant','Daniel Ford','Lily Dean','Eli Green','Ava Ray',
  'Theo Park','Sofia West','Eden Cole','Robin Cruz','Finn Mills','Zara Hill',
  'Max Bell','Amira Day','June Rose','Omar Ash','Jules Reid','Dana Scott'
]

export function seed(now = new Date()): DemoData {
  const specialists: Specialist[] = profiles.map((profile, i) => ({
    ...profile, active: true, fee: (i % 2 ? 200 : 350) + (i % 3) * 50,
    days: i % 2 ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5],
    start: 9 + i % 3, end: 17 + i % 3
  }))
  const patients = names.map((name, i) => ({
    id: 'p' + i, name, email: (i ? 'patient' + i : 'patient') + '@example.com', phone: ''
  }))
  const visits: Visit[] = Array.from({ length: 60 }, (_, i) => {
    const specialist = specialists[i % specialists.length]
    const past = i >= 30
    const date = new Date(now)
    const offset = (i % 30) % 7 + 1 + Math.floor((i % 30) / 16) * 7
    date.setDate(date.getDate() + (past ? -offset : offset))
    while (!specialist.days.includes(date.getDay())) date.setDate(date.getDate() + (past ? -1 : 1))
    date.setHours(specialist.start + i % 6, 0, 0, 0)
    return {
      id: 'visit-' + i, patientId: patients[i % 30].id, specialistId: specialist.id,
      fee: specialist.fee, time: date.getTime(),
      status: i % 7 === 6 ? 'Cancelled' : past ? 'Completed' : 'Scheduled',
      payment: i % 7 === 6 || (!past && i % 3 === 0) ? undefined : i % 2 ? 'Credit card' : 'PayPal'
    }
  })
  return { specialists, patients, visits }
}
