import { useDroppable } from '@dnd-kit/core'
import DraggableTask from './DraggableTask'

function Column({ id, title, tasks, onEdit, onDelete, onAddTask }) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  })

  const badgeColors = {
    backlog: 'bg-slate-800 text-slate-200',
    'in-progress': 'bg-sky-500/10 text-sky-300 border border-sky-500/40',
    review: 'bg-amber-500/10 text-amber-300 border border-amber-500/40',
    done: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40',
  }

  return (
    <section
      className={
        'kanban-column shadow-soft border flex flex-col max-h-[72vh] overflow-hidden ' +
        (isOver ? 'border-sky-400/70' : 'border-slate-800/80')
      }
    >
      <header className="px-4 pt-4 pb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold tracking-tight">
            {title}
          </h2>
          <span
            className={
              'text-[11px] px-2 py-0.5 rounded-full border border-slate-700/60 text-slate-300 ' +
              (badgeColors[id] || '')
            }
          >
            {tasks.length}
          </span>
        </div>
        <button
          onClick={onAddTask}
          className="text-xs text-slate-400 hover:text-slate-100 px-1.5 py-0.5 rounded-full hover:bg-slate-800/70"
        >
          +
        </button>
      </header>

      <div
        ref={setNodeRef}
        className="kanban-scroll flex-1 overflow-y-auto px-2.5 pb-3 space-y-2.5"
      >
        {tasks.length === 0 && (
          <div className="text-[11px] text-slate-500 border border-dashed border-slate-700/70 rounded-xl px-3 py-3 mt-1">
            Drop a card here or create a new one.
          </div>
        )}

        {tasks.map((task) => (
          <DraggableTask
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  )
}

export default Column
