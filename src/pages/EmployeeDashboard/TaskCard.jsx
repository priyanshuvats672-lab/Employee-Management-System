const statusConfig = {
  pending: {
    label: 'Pending',
    dot: 'bg-amber-400',
    badge: 'bg-amber-400/10 text-amber-400 border-amber-400/30',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  accepted: {
    label: 'Accepted',
    dot: 'bg-sky-400',
    badge: 'bg-sky-400/10 text-sky-400 border-sky-400/30',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  completed: {
    label: 'Completed',
    dot: 'bg-emerald-400',
    badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/30',
    icon: 'M5 13l4 4L19 7',
  },
  failed: {
    label: 'Failed',
    dot: 'bg-red-400',
    badge: 'bg-red-400/10 text-red-400 border-red-400/30',
    icon: 'M6 18L18 6M6 6l12 12',
  },
}

const priorityConfig = {
  High:   { dot: 'bg-red-400',     badge: 'bg-red-400/10 text-red-400 border-red-400/20' },
  Medium: { dot: 'bg-amber-400',   badge: 'bg-amber-400/10 text-amber-400 border-amber-400/20' },
  Low:    { dot: 'bg-emerald-400', badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' },
}

const TaskCard = ({ task, updateTaskStatus }) => {
  const sc = statusConfig[task.status] || statusConfig.pending
  const pc = priorityConfig[task.priority] || priorityConfig.Medium

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/8 hover:border-white/20 transition-all duration-200 group flex flex-col gap-3">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-base truncate">{task.title}</h3>
          <p className="text-white/40 text-xs mt-0.5">Assigned: {new Date(task.createdAt).toLocaleDateString()}</p>
        </div>
        {/* Status badge */}
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 ${sc.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
          {sc.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed line-clamp-2">{task.description}</p>

      {/* Meta row */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Priority */}
        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${pc.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${pc.dot}`} />
          {task.priority}
        </span>
        {/* Deadline */}
        {task.deadline && (
          <span className="flex items-center gap-1 text-white/40 text-xs">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Due: {task.deadline}
          </span>
        )}
      </div>

      {/* Action buttons — only show if task is in a changeable state */}
      <div className="flex items-center gap-2 pt-1 flex-wrap">
        {task.status === 'pending' && (
          <>
            <button
              onClick={() => updateTaskStatus(task.id, 'accepted')}
              className="flex items-center gap-1.5 text-xs bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/30 text-sky-400 px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Accept
            </button>
            <button
              onClick={() => updateTaskStatus(task.id, 'failed')}
              className="flex items-center gap-1.5 text-xs bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Decline
            </button>
          </>
        )}

        {task.status === 'accepted' && (
          <button
            onClick={() => updateTaskStatus(task.id, 'completed')}
            className="flex items-center gap-1.5 text-xs bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Mark Complete
          </button>
        )}

        {(task.status === 'completed' || task.status === 'failed') && (
          <span className="text-white/25 text-xs italic">No further actions</span>
        )}
      </div>
    </div>
  )
}

export default TaskCard