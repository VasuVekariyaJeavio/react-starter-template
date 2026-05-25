import { Outlet } from 'react-router'
import { Sidebar } from '../sidebar/sidebar'

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[#f6f8fa]">
      <Sidebar />
      <main className="flex-1 p-8 text-[var(--text-color)] bg-[var(--background-color)]">
        <Outlet />
      </main>
    </div>
  )
}
