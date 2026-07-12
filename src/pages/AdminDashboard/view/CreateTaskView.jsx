import React from 'react'
import AssignTaskForm from '../AssignTaskForm'

const CreateTaskView = ({ handleAssignTask, employees, selectedEmployee, setSelectedEmployee, setActiveTab }) => {
    return (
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
    )
}

export default CreateTaskView
