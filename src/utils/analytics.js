export function filterStudents(students, department = 'All', semester = 'All') {
  return students.filter((student) => {
    const departmentMatch = department === 'All' || student.department === department
    const semesterMatch = semester === 'All' || String(student.semester) === String(semester)
    return departmentMatch && semesterMatch
  })
}

export function getDepartmentAverages(students) {
  const departments = [...new Set(students.map((student) => student.department))]
  return departments.map((department) => {
    const group = students.filter((student) => student.department === department)
    const average = group.reduce((sum, student) => sum + student.marks, 0) / group.length
    return { department, average: Number(average.toFixed(1)) }
  })
}

export function getPassFailDistribution(students) {
  const pass = students.filter((student) => student.status === 'Pass').length
  const fail = students.filter((student) => student.status === 'Fail').length
  return [{ name: 'Pass', value: pass }, { name: 'Fail', value: fail }]
}

export function getSemesterTrends(students) {
  return [1, 2, 3, 4].map((semester) => {
    const values = students.map((student) => student.trend[semester - 1]).filter(Number.isFinite)
    const average = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0
    return { semester: `Sem ${semester}`, average: Number(average.toFixed(1)) }
  })
}
