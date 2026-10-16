import { Route, Routes } from 'react-router-dom'
import SearchPage from '@/pages/SearchPage'


function AppRoute() {
    return (
        <Routes>
            <Route path="/search" element={<SearchPage />} />
        </Routes>
    )
}

export default AppRoute