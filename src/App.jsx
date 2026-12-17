import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import AdminRoute from './components/AdminRoute'
import HomePage from './pages/HomePage'
import ConferencePage from './pages/ConferencePage'
import LoginPage from './pages/LoginPage'
import AdminConferencesPage from './pages/AdminConferencesPage'
import AdminUsersPage from './pages/AdminUsersPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/conferences/:id" element={<ConferencePage />} />
          <Route path="/connexion" element={<LoginPage />} />
          <Route element={<AdminRoute />}>
            <Route path="/admin/conferences" element={<AdminConferencesPage />} />
            <Route path="/admin/utilisateurs" element={<AdminUsersPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
