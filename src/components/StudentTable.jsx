export default function StudentTable({ students, onSelect }) {
  return <section className="panel table-panel">
    <div className="panel-heading"><div><h2>Student performance records</h2><p>Choose a row to open the individual student record.</p></div><span className="record-count">{students.length} records</span></div>
    {students.length === 0 ? <div className="empty-state">No students match the selected filters.</div> :
      <div className="table-scroll"><table><thead><tr><th>Student</th><th>Register number</th><th>Department</th><th>Semester</th><th>Marks</th><th>CGPA</th><th>Status</th></tr></thead>
        <tbody>{students.map((student) => <tr key={student.id} onClick={() => onSelect(student)} tabIndex="0" onKeyDown={(event) => event.key === 'Enter' && onSelect(student)}>
          <td><strong>{student.name}</strong></td><td>{student.regNo}</td><td>{student.department}</td><td>{student.semester}</td><td>{student.marks}%</td><td>{student.cgpa.toFixed(1)}</td>
          <td><span className={`status ${student.status.toLowerCase()}`}>{student.status}</span></td>
        </tr>)}</tbody></table></div>}
  </section>
}
