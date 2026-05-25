import { useEffect } from 'react'
import { NavLink } from 'react-router'
import { Button } from '@shared/components/button'
import { useToggle } from '@shared/hooks/use-toggle'

const NAV_LINK_BASE =
  'text-white no-underline text-[1.1rem] py-[0.7rem] px-4 rounded-md transition-colors duration-200 hover:bg-[#2d3136] hover:text-yellow-400'

const NAV_LINK_ACTIVE = 'bg-[#2d3136] !text-yellow-400'

export function Sidebar() {
  const { value: isDark, toggle } = useToggle(false)

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light',
    )
  }, [isDark])

  return (
    <div className="w-[220px] bg-gradient-to-br from-[#232526] to-[#414345] text-white shadow-[2px_0_8px_rgba(0,0,0,0.04)] flex flex-col py-8 px-4 justify-between">
      <nav className="flex flex-col gap-5">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : ''}`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : ''}`
          }
        >
          Settings
        </NavLink>
      </nav>
      <Button variant="primary" onClick={toggle}>
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </Button>
    </div>
  )
}
