export function createNotification(notification) {
    return {
        id: crypto.randomUUID(),
        ...notification ,    
        read: false,
        createdAt: Date.now()   
    }
}
export function markAllNotificationsAsRead(notifications, receiverId) {
    return notifications.map(notification =>
        (receiverId === null || notification.receiverId === receiverId)
            ? { ...notification, read: true }
            : notification
    )
}
