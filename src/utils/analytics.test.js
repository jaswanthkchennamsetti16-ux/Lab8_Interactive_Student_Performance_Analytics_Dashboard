import { describe, expect, it } from 'vitest'
import { filterStudents, getDepartmentAverages, getPassFailDistribution } from './analytics'

const sample = [
  { department: 'CSE', semester: 1, marks: 90, status: 'Pass' },
  { department: 'CSE', semester: 2, marks: 70, status: 'Pass' },
  { department: 'ECE', semester: 1, marks: 40, status: 'Fail' }
]

describe('student analytics utilities', () => {
  it('filters students by department and semester', () => {
    expect(filterStudents(sample, 'CSE', '1')).toHaveLength(1)
    expect(filterStudents(sample, 'All', 'All')).toHaveLength(3)
  })

  it('calculates department average marks', () => {
    expect(getDepartmentAverages(sample)).toEqual([
      { department: 'CSE', average: 80 },
      { department: 'ECE', average: 40 }
    ])
  })

  it('calculates pass and fail distribution', () => {
    expect(getPassFailDistribution(sample)).toEqual([
      { name: 'Pass', value: 2 },
      { name: 'Fail', value: 1 }
    ])
  })
})
