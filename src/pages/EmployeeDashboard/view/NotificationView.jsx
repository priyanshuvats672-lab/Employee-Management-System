import EmployeeNavbar from '../EmployeeNavbar'
import NotificationPanel from '../../../components/notifications/NotificationPanel'

const NotificationView = ({ notifications = [], onBack, unreadCount = 0, onBellClick }) => {
    const unread = notifications.filter(n => !n.read).length

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
            {/* Background orbs */}
            <div className="fixed top-0 left-0 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-600 rounded-full opacity-10 blur-3xl pointer-events-none" />

            {/* Navbar */}
            <EmployeeNavbar unreadCount={unreadCount} onBellClick={onBellClick} />

            {/* Main */}
            <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8">

                {/* Back button */}
                <button
                    onClick={onBack}
                    className="flex cursor-pointer items-center gap-2 text-white/50 hover:text-white text-sm mb-6 transition-colors duration-200"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Tasks
                </button>

                {/* Header banner */}
                <div className="mb-8 bg-gradient-to-r from-blue-600/25 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-1">Employee Portal</p>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">My Notifications</h1>
                        <p className="text-white/50 mt-2 text-sm">Updates on your assigned tasks.</p>
                    </div>
                    {unread > 0 && (
                        <span className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold px-4 py-2 rounded-xl">
                            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                            {unread} unread
                        </span>
                    )}
                </div>

                {/* Notification list */}
                <NotificationPanel notifications={notifications} />

            </main>
        </div>
    )
}

export default NotificationView
