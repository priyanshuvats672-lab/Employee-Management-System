import React from 'react'
import useAuth from '../../context/AuthContext'
import NotificationBell from '../../components/notifications/NotificationBell'

const EmployeeNavbar = ({ unreadCount = 0, onBellClick }) => {
  const { user, logout } = useAuth()
  const employeeName = user?.name || 'Employee'
  return (
    <nav className="relative z-10 backdrop-blur-xl bg-white/5 border-b border-white/10 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <div>
            <span className="font-bold text-white text-lg leading-none">EMS</span>
            <p className="text-white/40 text-xs leading-none mt-0.5">Employee Portal</p>
          </div>
        </div>

        {/* User + Logout */}
        <div className="flex items-center gap-3">
          {/* Notification Bell */}
          <NotificationBell unreadCount={unreadCount} onClick={onBellClick} />
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-white text-sm font-medium">{employeeName}</span>
            <span className="text-white/40 text-xs">{user?.email}</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center font-bold text-sm shadow-lg">
            {employeeName.split(' ').map(n => n[0]).join('')}
          </div>
          <button
            onClick={logout}
            className="flex cursor-pointer items-center gap-1.5 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 text-white/60 hover:text-red-400 px-3 py-2 rounded-xl text-sm transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default EmployeeNavbar
