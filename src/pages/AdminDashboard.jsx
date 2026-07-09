import React, { useState } from 'react'
import { employees } from '../data/user'
import AssignTaskForm from './AssignTaskForm'

const avatarColors = [
  'from-violet-500 to-indigo-600',
  'from-pink-500 to-rose-600',
  'from-emerald-500 to-teal-600',
  'from-amber-500 to-orange-600',
  'from-sky-500 to-cyan-600',
]

const AdminDashboard = ({ user, onLogout, addTask }) => {
  const [employeeList, setEmployeeList] = useState(employees)
  const [activeTab, setActiveTab] = useState('overview') // overview | create
  const [selectedEmployee, setSelectedEmployee] = useState(employees)

  const [successMsg, setSuccessMsg] = useState('')

  const totalTasks = employeeList.reduce((acc, e) => acc + e.tasks.length, 0)
  const completedTasks = employeeList.reduce(
    (acc, e) => acc + e.tasks.filter((t) => t.status === 'completed').length, 0
  )

  const handleAssignTask = (e, form) => {
    e.preventDefault()
    if (!selectedEmployee) return

    const taskData = { ...form, assignTo: selectedEmployee }

    // Bubble task up to App-level state so EmployeeDashboard can access it
    if (addTask) addTask(taskData)

    // Update local employeeList for dashboard stats/UI
    setEmployeeList((prev) =>
      prev.map((emp) =>
        emp.id === selectedEmployee
          ? { ...emp, tasks: [...emp.tasks, taskData] }
          : emp
      )
    )

    setSuccessMsg(`Task "${form.title}" assigned successfully!`)
    setSelectedEmployee(null)   // clear pre-selection so form resets
    setTimeout(() => setSuccessMsg(''), 3500)
    setActiveTab('overview')
  }

  const adminName = user?.name || 'Admin'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white">
      {/* Background orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-purple-600 rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full opacity-10 blur-3xl pointer-events-none" />

      {/* ─── NAVBAR ─── */}
      <nav className="relative z-10 backdrop-blur-xl bg-white/5 border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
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
              <p className="text-white/40 text-xs leading-none mt-0.5">Admin Panel</p>
            </div>
          </div>

          {/* Nav tabs */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/10">
            {[
              { id: 'overview', label: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
              { id: 'create', label: 'Create Task', icon: 'M12 4v16m8-8H4' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === tab.id
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                    : 'text-white/50 hover:text-white/80'
                  }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                </svg>
                {tab.label}
              </button>
            ))}
          </div>

          {/* User + Logout */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-white text-sm font-medium">{adminName}</span>
              <span className="text-white/40 text-xs">Administrator</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center font-bold text-sm shadow-lg">
              {adminName[0]}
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

      {/* ─── MAIN CONTENT ─── */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Success Toast */}
        {successMsg && (
          <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-2xl px-5 py-3.5 shadow-xl backdrop-blur-xl animate-bounce">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {successMsg}
          </div>
        )}

        {/* ══════════ OVERVIEW TAB ══════════ */}
        {activeTab === 'overview' && (
          <>
            {/* Welcome Banner */}
            <div className="mb-8 bg-gradient-to-r from-violet-600/30 to-indigo-600/20 border border-violet-500/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="text-violet-300 text-sm font-semibold uppercase tracking-widest mb-1">Admin Dashboard</p>
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">{adminName} 👋</span>
                </h1>
                <p className="text-white/50 mt-2 text-sm">Manage your team, assign tasks, and track progress — all in one place.</p>
              </div>
              <button
                onClick={() => setActiveTab('create')}
                className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-violet-600/30 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Assign Task
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Employees', value: employeeList.length, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', color: 'from-violet-500 to-indigo-600' },
                { label: 'Total Tasks', value: totalTasks, icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', color: 'from-sky-500 to-cyan-600' },
                { label: 'Completed', value: completedTasks, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'from-emerald-500 to-teal-600' },
                { label: 'Pending', value: totalTasks - completedTasks, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', color: 'from-amber-500 to-orange-600' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/8 transition-all duration-200 group">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                    </svg>
                  </div>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-white/50 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Employees List */}
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
              <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h2 className="text-white font-bold text-lg">Employees List</h2>
                </div>
                <span className="bg-violet-500/20 text-violet-400 text-xs font-semibold px-3 py-1 rounded-full border border-violet-500/30">
                  {employeeList.length} members
                </span>
              </div>

              <div className="divide-y divide-white/5">
                {employeeList.map((emp, idx) => {
                  const pending = emp.tasks.filter((t) => t.status !== 'completed').length
                  const completed = emp.tasks.filter((t) => t.status === 'completed').length
                  return (
                    <div key={emp.id} className="px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors duration-150 group">
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center font-bold text-base shadow-lg flex-shrink-0`}>
                          {emp.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">{emp.name}</p>
                          <p className="text-white/40 text-xs">{emp.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        {/* Task counts */}
                        <div className="hidden sm:flex items-center gap-4 text-xs">
                          <div className="text-center">
                            <p className="text-white font-bold text-base">{emp.tasks.length}</p>
                            <p className="text-white/40">Total</p>
                          </div>
                          <div className="text-center">
                            <p className="text-amber-400 font-bold text-base">{pending}</p>
                            <p className="text-white/40">Pending</p>
                          </div>
                          <div className="text-center">
                            <p className="text-emerald-400 font-bold text-base">{completed}</p>
                            <p className="text-white/40">Done</p>
                          </div>
                        </div>

                        {/* Assign button */}
                        <button
                          onClick={() => {
                            setSelectedEmployee(emp.id)
                            setActiveTab('create')
                          }}
                          className="flex items-center gap-1.5 text-xs bg-violet-600/20 hover:bg-violet-600/40 border border-violet-500/20 hover:border-violet-500/50 text-violet-400 hover:text-violet-300 px-3 py-1.5 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Assign
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* ══════════ CREATE TASK TAB ══════════ */}
        {activeTab === 'create' && (
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <button
                onClick={() => setActiveTab('overview')}
                className="flex items-center gap-2 text-white/50 hover:text-white text-sm mb-4 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Overview
              </button>
              <h2 className="text-3xl font-bold text-white">Create & Assign Task</h2>
              <p className="text-white/40 text-sm mt-1">Fill in the details below to assign a task to an employee.</p>
            </div>

            {/* Form Card */}
            <AssignTaskForm
              handleAssignTask={handleAssignTask}
              employeeList={employeeList}
              selectedEmployee={selectedEmployee}
              onEmployeeChange={setSelectedEmployee}
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default AdminDashboard
