import { Outlet } from 'react-router'
import Navbar from './Navbar/Navbar'
import { AuthProvider } from '../../context/AuthContext'
import './Layout.css'

export default function Layout() {
  return (
    <AuthProvider>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </AuthProvider>
  )
}
