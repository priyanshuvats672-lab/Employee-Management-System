import { useState } from 'react'
import AssignTaskForm from './AssignTaskForm'
import AdminNavbar from './AdminNavbar'
import Statistics from './Statistics'
import EmployeeList from './EmployeeList'
import useAuth from '../../context/AuthContext'
import OverviewView from './view/OverviewView'
import CreateTaskView from './view/CreateTaskView'
import NotificationView from './view/NotificationView'

const AdminDashboard = ({ addTask, employees, tasks = [], notifications = [], onMarkAllNotificationsAsRead }) => {
    const { user } = useAuth()
    const [selectedEmployee, setSelectedEmployee] = useState(null)
    const [activeView, setActiveView] = useState("overview");

    const handleAssignEmployee = (empID) => {
        setSelectedEmployee(empID)
        setActiveView('create')
    }

    const handleActiveTab = (tabID) => {
        setActiveView(tabID)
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
    const unreadCount = notifications.filter(n => !n.read).length

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
            {/* Background orbs */}
            <div className="fixed top-0 left-0 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-600 rounded-full opacity-10 blur-3xl pointer-events-none" />

            {/* ─── NAVBAR ─── */}
            <AdminNavbar
                activeTab={activeView}
                changeActiveTab={(tabId) => {
                    handleActiveTab(tabId)
                    if (tabId === 'notification' && onMarkAllNotificationsAsRead) {
                        onMarkAllNotificationsAsRead(null) // null = mark all (admin sees all)
                    }
                }}
                unreadCount={unreadCount}
            />

            {/* ─── MAIN CONTENT ─── */}
            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">

                {/* ══════════ OVERVIEW TAB ══════════ */}
                {activeView === 'overview' && (
                    <OverviewView
                        adminName={adminName}
                        employees={employees}
                        tasks={tasks}
                        setActiveTab={handleActiveTab}
                        handleAssignEmployee={handleAssignEmployee}
                    />
                )}

                {/* ══════════ CREATE TASK TAB ══════════ */}
                {activeView === 'create' && (
                    <CreateTaskView
                        handleAssignTask={handleAssignTask}
                        employees={employees}
                        selectedEmployee={selectedEmployee}
                        setSelectedEmployee={setSelectedEmployee}
                        setActiveTab={handleActiveTab}
                    />
                )}

                {activeView === 'notification' && (
                    <NotificationView notifications={notifications} />
                )}
            </main>
        </div>
    )
}

export default AdminDashboard
