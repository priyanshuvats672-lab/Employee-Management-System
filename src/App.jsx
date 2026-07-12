import { useState } from 'react'
import { employees } from './data/user'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'
import { createTask, updateTaskStatus } from './services/taskServices'
import useAuth from './context/AuthContext'
import { createNotification, markAllNotificationsAsRead } from './services/notificationService'

const App = () => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [notifications, setNotifications] = useState([]);

  function addNotification(notificationData) {
    const notification = createNotification(notificationData);

    setNotifications(prev => [...prev, notification]);
  }

  function notifyTaskAssigned(task){
    addNotification({
      message: `${task.title} assigned`,
      receiverId: task.assignTo,
      type: "assigned"
    });
  }

  function notifyTaskCompleted(task){
    addNotification({
      message: `${task.title} completed`,
      receiverId: task.assignTo,
      type: "completed"
    });
  }

  function notifyTaskFailed(task){
    addNotification({
      message: `${task.title} failed`,
      receiverId: task.assignTo,
      type: "failed"
    });
  }

  function addTask(task) {
    const newTask = createTask(task);
    setTasks(prevTasks => [...prevTasks, newTask])
    notifyTaskAssigned(newTask)
  }
  
  function updateTask(taskId, newStatus) {
    const task = tasks.find(t => t.id === taskId);
    setTasks(prev => updateTaskStatus(prev, taskId, newStatus))
    if(newStatus === 'completed'){
      notifyTaskCompleted(task)
    }
    if(newStatus === 'failed'){
      notifyTaskFailed(task);
    }
  }

  function handleMarkAllNotificationsAsRead(receiverId) {
    setNotifications(prev =>
        markAllNotificationsAsRead(prev, receiverId)
    );
}

  if (!user) {
    return <LoginPage />
  }

  if (user.role === 'admin') {
    return (
      <AdminDashboard
        employees={employees}
        tasks={tasks}
        addTask={addTask}
        notifications={notifications}
        onMarkAllNotificationsAsRead = {handleMarkAllNotificationsAsRead}
      />
    )
  }

  // Filter tasks assigned to this employee
  const employeeTasks = tasks.filter(t => t.assignTo === user.id)

  return (
    <EmployeeDashboard
      tasks={employeeTasks}
      updateTaskStatus={updateTask}
      notifications={notifications}
      onMarkAllNotificationsAsRead = {handleMarkAllNotificationsAsRead}
    />
  )
}

export default App
