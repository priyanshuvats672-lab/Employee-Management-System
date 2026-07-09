import { useState } from 'react'

const priorityConfig = {
    High: { dot: 'bg-red-400', badge: 'bg-red-400/10 text-red-400 border-red-400/20' },
    Medium: { dot: 'bg-amber-400', badge: 'bg-amber-400/10 text-amber-400 border-amber-400/20' },
    Low: { dot: 'bg-emerald-400', badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' },
}

const AssignTaskForm = ({ handleAssignTask, employeeList, selectedEmployee, onEmployeeChange }) => {
    const [form, setForm] = useState({
        title: '',
        description: '',
        deadline: '',
        priority: 'Medium',
    })
    const handleFormChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }))
    }
    return (
        <form onSubmit={(e) => handleAssignTask(e, form)} className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 space-y-5 backdrop-blur-xl">

            {/* Task Title */}
            <div>
                <label className="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Task Title</label>
                <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => handleFormChange('title', e.target.value)}
                    placeholder="e.g. Prepare Q3 Sales Report"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 transition-all duration-200"
                />
            </div>

            {/* Description */}
            <div>
                <label className="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Description</label>
                <textarea
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    placeholder="Describe the task in detail..."
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 transition-all duration-200 resize-none"
                />
            </div>

            {/* Deadline + Priority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Deadline</label>
                    <input
                        type="date"
                        required
                        value={form.deadline}
                        onChange={(e) => handleFormChange('deadline', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 transition-all duration-200 [color-scheme:dark]"
                    />
                </div>
                <div>
                    <label className="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Priority</label>
                    <select
                        value={form.priority}
                        onChange={(e) => handleFormChange('priority', e.target.value)}
                        className="w-full bg-slate-800 border border-white/10 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 transition-all duration-200"
                    >
                        <option value="High">🔴 High</option>
                        <option value="Medium">🟡 Medium</option>
                        <option value="Low">🟢 Low</option>
                    </select>
                </div>
            </div>

            {/* Assign To */}
            <div>
                <label className="block text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Assign To</label>
                <select
                    required
                    value={selectedEmployee != null ? String(selectedEmployee) : ''}
                    onChange={(e) => onEmployeeChange(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-white/10 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 transition-all duration-200"
                >
                    <option value="">— Select Employee —</option>
                    {employeeList.map((emp) => (
                        <option key={emp.id} value={String(emp.id)}>
                            {emp.name} ({emp.email})
                        </option>
                    ))}
                </select>
            </div>

            {/* Priority preview badge */}
            {form.priority && (
                <div className="flex items-center gap-2">
                    <span className="text-white/40 text-xs">Priority preview:</span>
                    <span className={`inline-flex items-center gap-1.5 border text-xs font-semibold px-3 py-1 rounded-full ${priorityConfig[form.priority].badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${priorityConfig[form.priority].dot}`} />
                        {form.priority}
                    </span>
                </div>
            )}

            {/* Submit */}
            <button
                type="submit"
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-violet-600/30 hover:shadow-violet-500/50 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 mt-2"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Assign Task
            </button>
        </form>
    )
}

export default AssignTaskForm
