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
    <>
      {/* ══════════ OVERVIEW TAB ══════════ */}
      {activeView === 'tasks' && (
        <TaskView
          tasks={tasks}
          updateTaskStatus={updateTaskStatus}
          employeeName={employeeName}
          unreadCount={unreadCount}
          onBellClick={() => {
            setActiveView('notification')
            onMarkAllNotificationsAsRead(user.id)
          }}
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
    </>
  )
}

export default EmployeeDashboard
