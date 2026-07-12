import React from 'react'
import Statistics from '../Statistics'
import EmployeeList from '../EmployeeList'

const OverviewView = ({ adminName, employees, tasks, setActiveTab, handleAssignEmployee }) => {
    return (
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
    )
}

export default OverviewView
