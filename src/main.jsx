import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { AdminConferences, AdminRoute, AdminUsers, Conference, Home, Layout, Login, NotFound } from './components'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'conferences/:id', element: <Conference /> },
      { path: 'connexion', element: <Login /> },
      {
        path: 'admin',
        element: <AdminRoute />,
        children: [
          { path: 'conferences', element: <AdminConferences /> },
          { path: 'utilisateurs', element: <AdminUsers /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
