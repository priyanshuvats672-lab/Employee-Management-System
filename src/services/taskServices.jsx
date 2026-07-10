export function createTask(taskData) {
    return {
        id: Date.now(),
        status: "pending",
        createdAt: new Date(),
        ...taskData,
    };
}

export function updateTaskStatus(tasks, taskId, status) {
    return tasks.map(task =>
        task.id === taskId
            ? { ...task, status }
            : task
    )
}