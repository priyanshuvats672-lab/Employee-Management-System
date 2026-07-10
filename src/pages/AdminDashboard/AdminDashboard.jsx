import { useState } from 'react'
import AssignTaskForm from './AssignTaskForm'
import AdminNavbar from './AdminNavbar'
import Statistics from './Statistics'
import EmployeeList from './EmployeeList'

const AdminDashboard = ({ user, onLogout, addTask, employees, tasks = [] }) => {
    const [activeTab, setActiveTab] = useState('overview') // overview | create
    const [selectedEmployee, setSelectedEmployee] = useState(null)

    const handleAssignEmployee = (empID) => {
        setSelectedEmployee(empID)
        setActiveTab('create')
    }

    const handleActiveTab = (tabID) => {
        setActiveTab(tabID)
    }

    const handleAssignTask = (e, form) => {
        e.preventDefault()
        if (!selectedEmployee) return

        const taskData = { ...form, assignTo: selectedEmployee, status: 'pending' }

        // Bubble task up to App-level state so EmployeeDashboard can access it
        if (addTask) addTask(taskData)

        setSelectedEmployee(null) 
    }

    const adminName = user?.name || 'Admin'

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
            {/* Background orbs */}
            <div className="fixed top-0 left-0 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-600 rounded-full opacity-10 blur-3xl pointer-events-none" />

            {/* ─── NAVBAR ─── */}
            <AdminNavbar
                user={user}
                activeTab={activeTab}
                changeActiveTab={handleActiveTab}
                onLogout={onLogout}
            />

            {/* ─── MAIN CONTENT ─── */}
            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">

                {/* ══════════ OVERVIEW TAB ══════════ */}
                {activeTab === 'overview' && (
                    <>
                        {/* Welcome Banner */}
                        <div className="mb-8 bg-gradient-to-r from-blue-600/30 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                                <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-1">Admin Dashboard</p>
                                <h1 className="text-3xl md:text-4xl font-bold text-white">
                                    Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">{adminName} 👋</span>
                                </h1>
                                <p className="text-white/50 mt-2 text-sm">Manage your team, assign tasks, and track progress — all in one place.</p>
                            </div>
                            <button
                                onClick={() => setActiveTab('create')}
                                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Assign Task
                            </button>
                        </div>

                        {/* Stats Row */}
                        <Statistics employeeList={employees} tasks={tasks} />

                        {/* Employees List */}
                        <EmployeeList
                            employees={employees}
                            tasks={tasks}
                            onAssignEmployee={handleAssignEmployee}
                        />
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
                            <h2 className="text-3xl font-bold text-white">Create &amp; Assign Task</h2>
                            <p className="text-white/40 text-sm mt-1">Fill in the details below to assign a task to an employee.</p>
                        </div>

                        {/* Form Card */}
                        <AssignTaskForm
                            handleAssignTask={handleAssignTask}
                            employeeList={employees}
                            selectedEmployee={selectedEmployee}
                            onEmployeeChange={setSelectedEmployee}
                            onTaskAssigned={() => setActiveTab('overview')}
                        />
                    </div>
                )}
            </main>
        </div>
    )
}

export default AdminDashboard
