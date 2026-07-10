import React from 'react'

const avatarColors = [
    'from-blue-500 to-cyan-600',
    'from-pink-500 to-rose-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-sky-500 to-blue-600',
]

const EmployeeList = ({ employees, tasks = [], onAssignEmployee }) => {
    return (
        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h2 className="text-white font-bold text-lg">Employees List</h2>
                </div>
                <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full border border-blue-500/30">
                    {employees.length} members
                </span>
            </div>

            <div className="divide-y divide-white/5">
                {employees.map((emp, idx) => {
                    const empTasks   = tasks.filter(t => t.assignTo === emp.id)
                    const total      = empTasks.length
                    const completed  = empTasks.filter(t => t.status === 'completed').length
                    const pending    = total - completed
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
                                        <p className="text-white font-bold text-base">{total}</p>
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
                                    onClick={() => onAssignEmployee(emp.id)}
                                    className="flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/20 hover:border-blue-500/50 text-blue-400 hover:text-blue-300 px-3 py-1.5 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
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
    )
}

export default EmployeeList
