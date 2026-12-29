# Lab 8 – Interactive Student Performance Analytics Dashboard

A Vite + React dashboard for analysing university student performance with Recharts, REST API integration, filters, drill-down and a student details modal.

## Requirements covered
- Vite + React using JavaScript JSX.
- `useEffect()` fetches data from the local REST endpoint `GET /api/performance`.
- `useState()` manages fetched data, filters, loading/error/empty/success states and selected student.
- Reusable Recharts components: department average bar chart, pass/fail pie chart and semester trend line chart.
- Student performance table with department and semester filters.
- Chart interactions support drill-down to department, status and semester records.
- Reusable chart panel and metric card components.
- Vitest test cases verify filtering, department averages and pass/fail calculations.

## Run the project
```bash
npm install
npm run dev
```
Open the localhost URL printed by Vite. Do not use VS Code Live Server / Go Live for this Vite application.

## Run tests
```bash
npm test
```

## Build for production
```bash
npm run build
```

## REST API
The Vite development server provides a local GET endpoint at `/api/performance`. The React application calls it with `fetch()` from `useEffect()` through `src/data/api.js`. This keeps the exercise self-contained and avoids depending on a third-party API or API key.

## AI-assisted code review checklist
Review the generated implementation before submission:
1. Confirm each component's props and responsibility.
2. Trace the `useEffect()` request and loading, error, empty and success state transitions.
3. Check `filterStudents()` and chart aggregation functions.
4. Verify chart click handlers and the table's student detail selection.
5. Run `npm test` and `npm run build`; resolve any reported errors.
