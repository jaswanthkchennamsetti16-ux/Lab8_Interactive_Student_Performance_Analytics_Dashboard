// Fetch data from the local REST API provided by the Vite development server.
export async function fetchStudentPerformance() {
  const response = await fetch('/api/performance')
  if (!response.ok) {
    throw new Error(`Unable to load performance data (HTTP ${response.status})`)
  }
  const payload = await response.json()
  if (!Array.isArray(payload.students)) {
    throw new Error('The API response does not contain a valid students list.')
  }
  return payload.students
}
