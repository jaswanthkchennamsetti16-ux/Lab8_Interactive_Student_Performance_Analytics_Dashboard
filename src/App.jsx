import { useCallback, useEffect, useMemo, useState } from 'react'
import { Activity, RefreshCw, Sparkles } from 'lucide-react'
import MetricCard from './components/MetricCard'
import { DepartmentBarChart, PassFailPieChart, SemesterLineChart } from './components/PerformanceCharts'
import StudentTable from './components/StudentTable'
import StudentModal from './components/StudentModal'
import { fetchStudentPerformance } from './data/api'
import { filterStudents, getDepartmentAverages, getPassFailDistribution, getSemesterTrends } from './utils/analytics'

export default function App() {
  const [students, setStudents] = useState([])
  const [department, setDepartment] = useState('All')
  const [semester, setSemester] = useState('All')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [drilldown, setDrilldown] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const loadData = useCallback(async () => {
    setStatus('loading')
    setError('')
    try {
      const records = await fetchStudentPerformance()
      setStudents(records)
      setStatus(records.length ? 'success' : 'empty')
    } catch (err) {
      setError(err.message || 'Something went wrong while loading data.')
      setStatus('error')
    }
  }, [])

  useEffect(() => { loadData() }, [loadData])

  const filteredStudents = useMemo(() => filterStudents(students, department, semester), [students, department, semester])
  const visibleStudents = useMemo(() => {
    if (!drilldown) return filteredStudents
    if (drilldown.type === 'department') return filteredStudents.filter((s) => s.department === drilldown.value)
    if (drilldown.type === 'status') return filteredStudents.filter((s) => s.status === drilldown.value)
    if (drilldown.type === 'semester') return filteredStudents.filter((s) => `Sem ${s.semester}` === drilldown.value)
    return filteredStudents
  }, [filteredStudents, drilldown])

  const departmentData = useMemo(() => getDepartmentAverages(filteredStudents), [filteredStudents])
  const passFailData = useMemo(() => getPassFailDistribution(filteredStudents), [filteredStudents])
  const trendData = useMemo(() => getSemesterTrends(filteredStudents), [filteredStudents])
  const average = filteredStudents.length ? (filteredStudents.reduce((sum, s) => sum + s.marks, 0) / filteredStudents.length).toFixed(1) : '—'
  const passCount = filteredStudents.filter((s) => s.status === 'Pass').length

  const handleChartSelect = (selection) => {
    if (selection.type === 'semester') {
      const value = Number(selection.value.replace('Sem ', ''))
      setSemester(String(value))
    } else if (selection.type === 'department') setDepartment(selection.value)
    else setDrilldown(selection)
  }

  if (status === 'loading') return <main className="state-screen"><div className="loader"></div><h2>Loading student analytics…</h2><p>Connecting to the performance REST API.</p></main>
  if (status === 'error') return <main className="state-screen"><div className="state-icon error">!</div><h2>Unable to load dashboard data</h2><p>{error}</p><button className="primary-button" onClick={loadData}><RefreshCw size={16}/> Try again</button></main>
  if (status === 'empty') return <main className="state-screen"><div className="state-icon">∅</div><h2>No student records found</h2><p>The API returned an empty student list.</p><button className="primary-button" onClick={loadData}>Reload data</button></main>

  return <div className="app-shell">
    <header className="topbar"><div className="brand"><span className="brand-mark"><Activity size={20}/></span>Campus<span>IQ</span></div><div className="topbar-right"><span className="live-dot"></span> LIVE ACADEMIC DATA <span className="avatar-small">FK</span></div></header>
    <main className="dashboard">
      <div className="page-heading"><div><p className="eyebrow">ACADEMIC INTELLIGENCE / OVERVIEW</p><h1>Student performance analytics</h1><p className="page-subtitle">A clear view of academic outcomes across departments and semesters.</p></div><div className="ai-tag"><Sparkles size={15}/> AI-assisted insights</div></div>
      <section className="filter-bar"><div className="filter-title">FILTER DATA</div><label>Department<select value={department} onChange={(e) => { setDepartment(e.target.value); setDrilldown(null) }}><option>All</option>{['CSE','ECE','IT','EEE'].map((d) => <option key={d}>{d}</option>)}</select></label><label>Semester<select value={semester} onChange={(e) => { setSemester(e.target.value); setDrilldown(null) }}><option value="All">All semesters</option>{[1,2,3].map((n) => <option key={n} value={n}>Semester {n}</option>)}</select></label><button className="reset-button" onClick={() => { setDepartment('All'); setSemester('All'); setDrilldown(null) }}>Reset filters</button></section>
      <section className="metrics-grid"><MetricCard label="Students analysed" value={filteredStudents.length} note="Records in current view" icon="users"/><MetricCard label="Average marks" value={`${average}${average === '—' ? '' : '%'}`} note="Current filtered cohort" icon="trend"/><MetricCard label="Pass percentage" value={`${filteredStudents.length ? Math.round(passCount / filteredStudents.length * 100) : 0}%`} note={`${passCount} students passed`} icon="cap"/><MetricCard label="At-risk students" value={filteredStudents.length - passCount} note="Require academic support" icon="alert"/></section>
      <div className="charts-grid"><DepartmentBarChart data={departmentData} onSelect={handleChartSelect}/><PassFailPieChart data={passFailData} onSelect={handleChartSelect}/><SemesterLineChart data={trendData} onSelect={handleChartSelect}/></div>
      {drilldown && <div className="drill-banner"><span>Chart drill-down: <b>{drilldown.value}</b> · {visibleStudents.length} matching student(s)</span><button onClick={() => setDrilldown(null)}>Clear drill-down ×</button></div>}
      <StudentTable students={visibleStudents} onSelect={setSelectedStudent}/>
      <footer className="footer-note">CampusIQ · Student Performance Analytics <span>Data loaded from local REST API · Lab Experiment 8</span></footer>
    </main>
    <StudentModal student={selectedStudent} onClose={() => setSelectedStudent(null)}/>
  </div>
}
