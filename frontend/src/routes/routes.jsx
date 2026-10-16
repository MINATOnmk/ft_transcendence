import { Navigate, Route, Routes } from 'react-router-dom'
import SearchPage from '@/pages/searchDocor/SearchPage'


function AppRoute() {
    return (
        <Routes>
            <Route path="/search" element={<SearchPage />} />
        </Routes>
    )
}

export default AppRoute