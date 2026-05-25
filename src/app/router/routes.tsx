import { createBrowserRouter } from 'react-router'
import { AppLayout } from './app-layout/app-layout'
import { Dashboard } from '@/app/features/dashboard'
import { Settings } from '@/app/features/settings'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'settings',
        element: <Settings />,
      },
    ],
  },
])
