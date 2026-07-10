import { useState } from 'react'
import { employees } from './data/user'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'
import { createTask, updateTaskStatus } from './services/taskServices'

const App = () => {
  const [loggedInUser, setLoggedInUser] = useState(null)
  const [tasks, setTasks] = useState([])

  const employeeList = employees

  function addTask(task) {
    const newTask = createTask(taskData);
    setTasks(prevTasks => [...prevTasks, newTask])
  }

  function updateTaskStatus(taskId, newStatus) {
    setTasks(prev =>
    updateTaskStatus(prev, taskId, newStatus)
    )
  }

  const handleLogin = (user) => {
    setLoggedInUser(user)
  }

  const handleLogout = () => {
    setLoggedInUser(null)
  }

  if (!loggedInUser) {
    return <LoginPage onLogin={handleLogin} />
  }

  if (loggedInUser.role === 'admin') {
    return (
      <AdminDashboard
        employees={employeeList}
        tasks={tasks}
        addTask={addTask}
        user={loggedInUser}
        onLogout={handleLogout}
      />
    )
  }

  // Filter tasks assigned to this employee
  const employeeTasks = tasks.filter(t => t.assignTo === loggedInUser.id)

  return (
    <EmployeeDashboard
      user={loggedInUser}
      tasks={employeeTasks}
      updateTaskStatus={updateTaskStatus}
      onLogout={handleLogout}
    />
  )
}

export default App
