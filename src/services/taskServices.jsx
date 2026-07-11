export function createTask(taskData) {
    return {
        id: Date.now(),
        status: "pending",
        createdAt: new Date(),
        ...taskData,
    };
}

export function updateTaskStatus(tasks, taskId, newStatus) {
    return tasks.map(task =>
        task.id === taskId
            ? { ...task, status : newStatus }
            : task
    )
}