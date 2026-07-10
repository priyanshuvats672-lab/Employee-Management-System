import { useState } from 'react'
import EmployeeNavbar from './EmployeeNavbar'
import TaskCard from './TaskCard'

// Map tab filter keys to task status values
const TAB_FILTERS = {
  all:       null,
  accepted:  'accepted',
  completed: 'completed',
  failed:    'failed',
}
const EmployeeDashboard = ({ user, tasks = [], updateTaskStatus, onLogout }) => {
  const [activeTab, setActiveTab] = useState('all')

  const employeeName = user?.name || 'Employee'

  const counts = {
    all:       tasks.length,
    accepted:  tasks.filter(t => t.status === 'accepted').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    failed:    tasks.filter(t => t.status === 'failed').length,
    pending:   tasks.filter(t => t.status === 'pending').length,
  }

  const filteredTasks =
    activeTab === 'all'
      ? tasks
      : tasks.filter(t => t.status === TAB_FILTERS[activeTab])

  const tabs = [
    { id: 'all',       label: 'My Tasks',  count: counts.all,       icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', color: 'blue' },
    { id: 'accepted',  label: 'Accepted',  count: counts.accepted,  icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',                                                                                         color: 'sky' },
    { id: 'completed', label: 'Completed', count: counts.completed, icon: 'M5 13l4 4L19 7',                                                                                                                         color: 'emerald' },
    { id: 'failed',    label: 'Failed',    count: counts.failed,    icon: 'M6 18L18 6M6 6l12 12',                                                                                                                   color: 'red' },
  ]

  const colorMap = {
    blue:    { active: 'bg-blue-600 text-white shadow-blue-600/30',       count: 'bg-blue-500/20 text-blue-300' },
    sky:     { active: 'bg-sky-600 text-white shadow-sky-600/30',         count: 'bg-sky-500/20 text-sky-300' },
    emerald: { active: 'bg-emerald-600 text-white shadow-emerald-600/30', count: 'bg-emerald-500/20 text-emerald-300' },
    red:     { active: 'bg-red-600 text-white shadow-red-600/30',         count: 'bg-red-500/20 text-red-300' },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* Background orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-600 rounded-full opacity-10 blur-3xl pointer-events-none" />

      {/* ─── NAVBAR ─── */}
      <EmployeeNavbar employeeName={employeeName} user = {user} onLogout = {onLogout}/>

      {/* ─── MAIN ─── */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Welcome Banner */}
        <div className="mb-8 bg-gradient-to-r from-blue-600/25 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-1">Employee Dashboard</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">{employeeName} 👋</span>
            </h1>
            <p className="text-white/50 mt-2 text-sm">Here are your assigned tasks. Accept, complete or report them below.</p>
          </div>

          {/* Quick stat pills */}
          <div className="flex gap-3 flex-wrap">
            <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-2xl px-5 py-3 min-w-[70px]">
              <span className="text-2xl font-bold text-white">{counts.all}</span>
              <span className="text-white/40 text-xs mt-0.5">Total</span>
            </div>
            <div className="flex flex-col items-center bg-amber-400/10 border border-amber-400/20 rounded-2xl px-5 py-3 min-w-[70px]">
              <span className="text-2xl font-bold text-amber-400">{counts.pending}</span>
              <span className="text-amber-400/60 text-xs mt-0.5">Pending</span>
            </div>
            <div className="flex flex-col items-center bg-emerald-400/10 border border-emerald-400/20 rounded-2xl px-5 py-3 min-w-[70px]">
              <span className="text-2xl font-bold text-emerald-400">{counts.completed}</span>
              <span className="text-emerald-400/60 text-xs mt-0.5">Done</span>
            </div>
          </div>
        </div>

        {/* ─── TAB BAR ─── */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {tabs.map(tab => {
            const cm = colorMap[tab.color]
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? `${cm.active} shadow-lg border-transparent`
                    : 'bg-white/5 border-white/10 text-white/50 hover:text-white/80 hover:bg-white/8'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                </svg>
                {tab.label}
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : cm.count}`}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* ─── TASK GRID ─── */}
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <p className="text-white/30 text-lg font-semibold">No tasks here</p>
            <p className="text-white/20 text-sm mt-1">
              {activeTab === 'all'
                ? 'Your admin has not assigned any tasks yet.'
                : `No ${activeTab} tasks found.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredTasks.map(task => (
              <TaskCard key={task.id} task={task} updateTaskStatus={updateTaskStatus} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default EmployeeDashboard
