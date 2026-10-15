import { Navigate, Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/doctors" replace />} />
        <Route path="/doctors" element={<FindDoctorPage />} />
        <Route path="/doctors/:id" element={<DoctorProfilePage />} />
        <Route path="*" element={<Navigate to="/doctors" replace />} />
      </Routes>
    </>
  )
}

export default App
