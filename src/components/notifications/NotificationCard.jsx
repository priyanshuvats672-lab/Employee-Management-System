const typeConfig = {
    assigned: {
        icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
        color: 'text-blue-400',
        bg: 'bg-blue-400/10 border-blue-400/20',
        dot: 'bg-blue-400',
        label: 'Task Assigned',
    },
    completed: {
        icon: 'M5 13l4 4L19 7',
        color: 'text-emerald-400',
        bg: 'bg-emerald-400/10 border-emerald-400/20',
        dot: 'bg-emerald-400',
        label: 'Task Completed',
    },
    failed: {
        icon: 'M6 18L18 6M6 6l12 12',
        color: 'text-red-400',
        bg: 'bg-red-400/10 border-red-400/20',
        dot: 'bg-red-400',
        label: 'Task Failed',
    },
}

const NotificationCard = ({ notification }) => {
    const config = typeConfig[notification.type] || typeConfig.assigned
    const time = new Date(notification.createdAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    })

    return (
        <div className={`flex items-start gap-4 p-4 rounded-2xl border transition-colors duration-150 ${notification.read ? 'bg-white/3 border-white/5' : 'bg-white/5 border-white/10 hover:bg-white/8'}`}>
            {/* Icon */}
            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 mt-0.5 ${config.bg}`}>
                <svg className={`w-4 h-4 ${config.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={config.icon} />
                </svg>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <p className={`text-[10px] font-bold uppercase tracking-widest mb-0.5 ${config.color}`}>
                    {config.label}
                </p>
                <p className="text-white/80 text-sm leading-snug">{notification.message}</p>
                <p className="text-white/30 text-xs mt-1">{time}</p>
            </div>

            {/* Unread dot */}
            {!notification.read && (
                <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-2 ${config.dot}`} />
            )}
        </div>
    )
}

export default NotificationCard
