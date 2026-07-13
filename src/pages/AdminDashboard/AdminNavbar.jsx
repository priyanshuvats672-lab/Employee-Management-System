import useAuth from '../../context/AuthContext'
import NotificationBell from '../../components/notifications/NotificationBell'

const AdminNavbar = ({ activeTab, changeActiveTab, unreadCount = 0 }) => {
    const { user, logout } = useAuth()
    const adminName = user?.name || 'Admin'

    return (
        <nav className="relative z-10 backdrop-blur-xl bg-white/5 border-b border-white/10 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Brand */}
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>
                    </div>
                    <div>
                        <span className="font-bold text-white text-lg leading-none">EMS</span>
                        <p className="text-white/40 text-xs leading-none mt-0.5">Admin Panel</p>
                    </div>
                </div>

                {/* Nav tabs */}
                <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/10">
                    {[
                        { id: 'overview', label: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
                        { id: 'create', label: 'Create Task', icon: 'M12 4v16m8-8H4' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => changeActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === tab.id
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                : 'text-white/50 hover:text-white/80'
                                }`}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                            </svg>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* User + Logout */}
                <div className="flex items-center gap-3">
                    {/* Notification Bell */}
                    <NotificationBell
                        unreadCount={unreadCount}
                        onClick={() => {changeActiveTab('notification');
                                        onMarkAllNotificationsAsRead(user.id);
                        }}
                    />
                    <div className="hidden sm:flex flex-col items-end">
                        <span className="text-white text-sm font-medium">{adminName}</span>
                        <span className="text-white/40 text-xs">Administrator</span>
                    </div>
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center font-bold text-sm shadow-lg shadow-blue-500/30 ring-2 ring-white/10">
                        {user?.profile ? (
                            <img
                                src={user.profile}
                                alt={adminName}
                                className="w-full h-full object-cover"
                                
                            />
                        ) : (
                            <span className="text-white">{adminName.charAt(0).toUpperCase()}</span>
                        )}
                    </div>
                    <button
                        onClick={logout}
                        className="flex cursor-pointer items-center gap-1.5 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 text-white/60 hover:text-red-400 px-3 py-2 rounded-xl text-sm transition-all duration-200"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default AdminNavbar
