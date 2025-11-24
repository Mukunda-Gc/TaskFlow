function TaskCard({ task, onEdit, onDelete }) {
  const priorityColor = {
    low: 'bg-slate-800 text-slate-300',
    medium: 'bg-amber-500/10 text-amber-300 border border-amber-500/40',
    high: 'bg-rose-500/10 text-rose-300 border border-rose-500/40',
  }[task.priority || 'medium']

  return (
    <article
      className="kanban-card fade-in-up bg-slate-900/95 border border-slate-700/80 rounded-2xl px-3.5 py-3.5 text-sm cursor-grab active:cursor-grabbing select-none"
      onClick={() => onEdit(task)}
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[11px] uppercase tracking-wide text-slate-500">
              {task.id}
            </span>
            {task.tag && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-800/90 text-slate-300">
                {task.tag}
              </span>
            )}
          </div>
          <h3 className="text-[14px] font-semibold text-slate-50 leading-snug line-clamp-2">
            {task.title || 'Untitled task'}
          </h3>
        </div>
        <button
          className="shrink-0 text-[10px] px-1.5 py-0.5 rounded-full text-slate-400 hover:text-rose-300 hover:bg-rose-900/40"
          onClick={(e) => {
            e.stopPropagation()
            onDelete(task.id)
          }}
        >
          ✕
        </button>
      </div>

      {task.description && (
        <p className="text-[12px] text-slate-400 line-clamp-3 mb-1.5">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between gap-2 mt-1 pt-1 border-t border-slate-800/80">
        <div className="flex items-center gap-1.5">
          {task.assignee && (
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-sky-500/10 border border-sky-500/40 text-[11px] text-sky-200">
              {task.assignee.charAt(0).toUpperCase()}
            </span>
          )}
          <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${priorityColor}`}>
            {task.priority || 'medium'} priority
          </span>
        </div>
        {task.due && (
          <span className="text-[11px] text-slate-400">
            {task.due}
          </span>
        )}
      </div>
    </article>
  )
}

export default TaskCard
