import { useState } from 'react'
import useAuth from '../../context/AuthContext'
import TaskView from './view/TaskView'
import NotificationView from './view/NotificationView'

// Map tab filter keys to task status values
const EmployeeDashboard = ({ tasks = [], updateTaskStatus, notifications = [] , onMarkAllNotificationsAsRead }) => {
  const { user } = useAuth()

  const [activeView, setActiveView] = useState("tasks");

  const employeeName = user?.name || 'Employee'
  const myNotifications = notifications.filter(n => n.receiverId === user?.id)
  const unreadCount = myNotifications.filter(n => !n.read).length



  return (
    <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">

      {/* ══════════ OVERVIEW TAB ══════════ */}
      {activeView === 'tasks' && (
        <TaskView
          tasks={tasks}
          updateTaskStatus={updateTaskStatus}
          employeeName={employeeName}
          unreadCount={unreadCount}
          onBellClick={() => {setActiveView('notification')
                            onMarkAllNotificationsAsRead(user.id)
          }
          }
        />
      )}

      {/* ══════════ NOTIFICATION ══════════ */}
      {activeView === 'notification' && (
        <NotificationView
          notifications={myNotifications}
          onBack={() => setActiveView('tasks')}
          unreadCount={unreadCount}
          onBellClick={() => setActiveView('notification')}
        />
      )}
    </main>
  )
}

export default EmployeeDashboard
