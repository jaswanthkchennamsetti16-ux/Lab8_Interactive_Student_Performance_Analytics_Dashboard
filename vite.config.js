import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A small local REST endpoint keeps the lab self-contained and reliable.
// The browser still retrieves data with fetch() from /api/performance.
const students = [
  { id: 1, name: 'Aarav Sharma', regNo: '260001', department: 'CSE', semester: 1, marks: 92, cgpa: 9.2, status: 'Pass', trend: [78, 84, 88, 92] },
  { id: 2, name: 'Diya Reddy', regNo: '260002', department: 'CSE', semester: 1, marks: 87, cgpa: 8.7, status: 'Pass', trend: [76, 80, 84, 87] },
  { id: 3, name: 'Ishaan Kumar', regNo: '260003', department: 'ECE', semester: 1, marks: 74, cgpa: 7.4, status: 'Pass', trend: [69, 72, 71, 74] },
  { id: 4, name: 'Meera Nair', regNo: '260004', department: 'IT', semester: 1, marks: 43, cgpa: 5.1, status: 'Fail', trend: [61, 56, 49, 43] },
  { id: 5, name: 'Arjun Patel', regNo: '260005', department: 'CSE', semester: 2, marks: 96, cgpa: 9.6, status: 'Pass', trend: [82, 88, 91, 96] },
  { id: 6, name: 'Sana Khan', regNo: '260006', department: 'EEE', semester: 2, marks: 81, cgpa: 8.1, status: 'Pass', trend: [70, 75, 78, 81] },
  { id: 7, name: 'Rohan Das', regNo: '260007', department: 'ECE', semester: 2, marks: 68, cgpa: 6.8, status: 'Pass', trend: [72, 70, 69, 68] },
  { id: 8, name: 'Ananya Rao', regNo: '260008', department: 'IT', semester: 2, marks: 38, cgpa: 4.7, status: 'Fail', trend: [58, 52, 45, 38] },
  { id: 9, name: 'Kabir Singh', regNo: '260009', department: 'EEE', semester: 3, marks: 89, cgpa: 8.9, status: 'Pass', trend: [75, 81, 85, 89] },
  { id: 10, name: 'Nisha Varma', regNo: '260010', department: 'CSE', semester: 3, marks: 78, cgpa: 7.8, status: 'Pass', trend: [68, 72, 75, 78] },
  { id: 11, name: 'Vikram Rao', regNo: '260011', department: 'ECE', semester: 3, marks: 34, cgpa: 4.2, status: 'Fail', trend: [55, 48, 40, 34] },
  { id: 12, name: 'Tara Joseph', regNo: '260012', department: 'IT', semester: 3, marks: 85, cgpa: 8.5, status: 'Pass', trend: [72, 76, 81, 85] }
]

function localPerformanceApi() {
  return {
    name: 'lab8-local-rest-api',
    configureServer(server) {
      server.middlewares.use('/api/performance', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Access-Control-Allow-Origin', '*')
        if (req.method !== 'GET') {
          res.statusCode = 405
          res.end(JSON.stringify({ message: 'Method not allowed' }))
          return
        }
        res.statusCode = 200
        res.end(JSON.stringify({ students, updatedAt: new Date().toISOString() }))
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), localPerformanceApi()],
  test: { environment: 'jsdom', setupFiles: './src/test/setup.js' }
})
