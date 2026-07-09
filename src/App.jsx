import{ useState } from 'react'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'

const App = () => {
  const [loggedInUser, setLoggedInUser] = useState(null)
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks(prevTasks => [...prevTasks, { ...task , id: Date.now()}])
  }

  function updateTaskStatus(taskId, newStatus) {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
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
