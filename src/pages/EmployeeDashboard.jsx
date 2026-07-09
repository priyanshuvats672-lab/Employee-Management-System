import { useState } from 'react'

const statusConfig = {
  pending: {
    label: 'Pending',
    dot: 'bg-amber-400',
    badge: 'bg-amber-400/10 text-amber-400 border-amber-400/30',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  accepted: {
    label: 'Accepted',
    dot: 'bg-sky-400',
    badge: 'bg-sky-400/10 text-sky-400 border-sky-400/30',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  completed: {
    label: 'Completed',
    dot: 'bg-emerald-400',
    badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/30',
    icon: 'M5 13l4 4L19 7',
  },
  failed: {
    label: 'Failed',
    dot: 'bg-red-400',
    badge: 'bg-red-400/10 text-red-400 border-red-400/30',
    icon: 'M6 18L18 6M6 6l12 12',
  },
}

const priorityConfig = {
  High:   { dot: 'bg-red-400',     badge: 'bg-red-400/10 text-red-400 border-red-400/20' },
  Medium: { dot: 'bg-amber-400',   badge: 'bg-amber-400/10 text-amber-400 border-amber-400/20' },
  Low:    { dot: 'bg-emerald-400', badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' },
}

// Map tab filter keys to task status values
const TAB_FILTERS = {
  all:       null,
  accepted:  'accepted',
  completed: 'completed',
  failed:    'failed',
}

const TaskCard = ({ task, updateTaskStatus }) => {
  const sc = statusConfig[task.status] || statusConfig.pending
  const pc = priorityConfig[task.priority] || priorityConfig.Medium

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/8 hover:border-white/20 transition-all duration-200 group flex flex-col gap-3">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-base truncate">{task.title}</h3>
          <p className="text-white/40 text-xs mt-0.5">Assigned: {task.createdAt}</p>
        </div>
        {/* Status badge */}
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 ${sc.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
          {sc.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed line-clamp-2">{task.description}</p>

      {/* Meta row */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Priority */}
        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${pc.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${pc.dot}`} />
          {task.priority}
        </span>
        {/* Deadline */}
        {task.deadline && (
          <span className="flex items-center gap-1 text-white/40 text-xs">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Due: {task.deadline}
          </span>
        )}
      </div>

      {/* Action buttons — only show if task is in a changeable state */}
      <div className="flex items-center gap-2 pt-1 flex-wrap">
        {task.status === 'pending' && (
          <>
            <button
              onClick={() => updateTaskStatus(task.id, 'accepted')}
              className="flex items-center gap-1.5 text-xs bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/30 text-sky-400 px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Accept
            </button>
            <button
              onClick={() => updateTaskStatus(task.id, 'failed')}
              className="flex items-center gap-1.5 text-xs bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Decline
            </button>
          </>
        )}

        {task.status === 'accepted' && (
          <button
            onClick={() => updateTaskStatus(task.id, 'completed')}
            className="flex items-center gap-1.5 text-xs bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Mark Complete
          </button>
        )}

        {(task.status === 'completed' || task.status === 'failed') && (
          <span className="text-white/25 text-xs italic">No further actions</span>
        )}
      </div>
    </div>
  )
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
    { id: 'all',       label: 'My Tasks',  count: counts.all,       icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', color: 'violet' },
    { id: 'accepted',  label: 'Accepted',  count: counts.accepted,  icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',                                                                                         color: 'sky' },
    { id: 'completed', label: 'Completed', count: counts.completed, icon: 'M5 13l4 4L19 7',                                                                                                                         color: 'emerald' },
    { id: 'failed',    label: 'Failed',    count: counts.failed,    icon: 'M6 18L18 6M6 6l12 12',                                                                                                                   color: 'red' },
  ]

  const colorMap = {
    violet:  { active: 'bg-violet-600 text-white shadow-violet-600/30',  count: 'bg-violet-500/20 text-violet-300' },
    sky:     { active: 'bg-sky-600 text-white shadow-sky-600/30',         count: 'bg-sky-500/20 text-sky-300' },
    emerald: { active: 'bg-emerald-600 text-white shadow-emerald-600/30', count: 'bg-emerald-500/20 text-emerald-300' },
    red:     { active: 'bg-red-600 text-white shadow-red-600/30',         count: 'bg-red-500/20 text-red-300' },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white">
      {/* Background orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-purple-600 rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full opacity-10 blur-3xl pointer-events-none" />

      {/* ─── NAVBAR ─── */}
      <nav className="relative z-10 backdrop-blur-xl bg-white/5 border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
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
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-white text-sm font-medium">{employeeName}</span>
              <span className="text-white/40 text-xs">{user?.email}</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center font-bold text-sm shadow-lg">
              {employeeName.split(' ').map(n => n[0]).join('')}
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 text-white/60 hover:text-red-400 px-3 py-2 rounded-xl text-sm transition-all duration-200"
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

      {/* ─── MAIN ─── */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Welcome Banner */}
        <div className="mb-8 bg-gradient-to-r from-sky-600/25 to-indigo-600/20 border border-sky-500/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-sky-300 text-sm font-semibold uppercase tracking-widest mb-1">Employee Dashboard</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-400">{employeeName} 👋</span>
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
