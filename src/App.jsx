import { useState } from 'react'
import { employees } from './data/user'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'
import { createTask, updateTaskStatus } from './services/taskServices'
import useAuth from './context/AuthContext'

const App = () => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    const newTask = createTask(task);
    setTasks(prevTasks => [...prevTasks, newTask])
  }

  function updateTask(taskId, newStatus) {
    setTasks(prev => updateTaskStatus(prev, taskId, newStatus))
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
      />
    )
  }

  // Filter tasks assigned to this employee
  const employeeTasks = tasks.filter(t => t.assignTo === user.id)

  return (
    <EmployeeDashboard
      tasks={employeeTasks}
      updateTaskStatus={updateTask}
    />
  )
}

export default App
