import NotificationPanel from '../../../components/notifications/NotificationPanel'

const NotificationView = ({ notifications = [] }) => {
    const unreadCount = notifications.filter(n => !n.read).length

    return (
        <>
            {/* Header */}
            <div className="mb-8 bg-gradient-to-r from-blue-600/30 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-1">Admin Panel</p>
                    <h1 className="text-3xl md:text-4xl font-bold text-white">Notifications</h1>
                    <p className="text-white/50 mt-2 text-sm">All task activity across your team.</p>
                </div>
                {unreadCount > 0 && (
                    <span className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold px-4 py-2 rounded-xl">
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                        {unreadCount} unread
                    </span>
                )}
            </div>

            {/* Notification list */}
            <NotificationPanel notifications={notifications} />
        </>
    )
}

export default NotificationView
