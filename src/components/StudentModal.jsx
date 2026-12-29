import { useEffect } from 'react'
import { X, GraduationCap, Hash, Building2, Award } from 'lucide-react'

export default function StudentModal({ student, onClose }) {
  useEffect(() => {
    if (!student) return
    const handleKeyDown = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [student, onClose])

  if (!student) return null
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="student-modal" role="dialog" aria-modal="true" aria-labelledby="student-modal-title">
      <button className="icon-button modal-close" onClick={onClose} aria-label="Close student details"><X size={19} /></button>
      <div className="modal-avatar">{student.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div>
      <p className="eyebrow">INDIVIDUAL STUDENT RECORD</p><h2 id="student-modal-title">{student.name}</h2>
      <p className="modal-subtitle">Academic performance profile</p>
      <div className="detail-grid">
        <div><Hash size={16}/><span>Register number</span><strong>{student.regNo}</strong></div>
        <div><Building2 size={16}/><span>Department</span><strong>{student.department}</strong></div>
        <div><GraduationCap size={16}/><span>Semester</span><strong>{student.semester}</strong></div>
        <div><Award size={16}/><span>CGPA</span><strong>{student.cgpa.toFixed(1)} / 10</strong></div>
      </div>
      <div className="modal-result"><span>Marks</span><strong>{student.marks}%</strong><span className={`status ${student.status.toLowerCase()}`}>{student.status}</span></div>
      <button className="primary-button modal-done" onClick={onClose}>Close details</button>
    </section>
  </div>
}
