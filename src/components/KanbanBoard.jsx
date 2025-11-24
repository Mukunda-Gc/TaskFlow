import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { INITIAL_TASKS, STATUSES } from '../data/initialData'
import Column from './Column'
import EditTaskModal from './EditTaskModal'

function KanbanBoard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [editingTask, setEditingTask] = useState(null)
  const [isAdding, setIsAdding] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
  )

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over) return

    const taskId = active.id
    const newStatus = over.id

    if (!STATUSES.some((s) => s.id === newStatus)) {
      return
    }

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    )
  }

  function handleEdit(task) {
    setEditingTask(task)
  }

  function handleDelete(taskId) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId))
  }

  function handleSaveTask(updatedTask) {
    setTasks((prev) => {
      const exists = prev.find((t) => t.id === updatedTask.id)
      if (exists) {
        return prev.map((t) =>
          t.id === updatedTask.id ? updatedTask : t,
        )
      }
      return [updatedTask, ...prev]
    })
    setEditingTask(null)
    setIsAdding(false)
  }

  function handleAddTask(statusId) {
    const defaultStatus = statusId || 'backlog'
    setEditingTask({
      id: '',
      title: '',
      description: '',
      status: defaultStatus,
      assignee: '',
      priority: 'medium',
      due: '',
      tag: '',
    })
    setIsAdding(true)
  }

  function handleCancelEdit() {
    setEditingTask(null)
    setIsAdding(false)
  }

  const tasksByStatus = STATUSES.reduce((acc, col) => {
    acc[col.id] = tasks.filter((t) => t.status === col.id)
    return acc
  }, {})

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="mb-3 md:mb-5 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="px-2 py-1 rounded-full bg-slate-900/80 border border-slate-700/80">
            {tasks.length} tasks
          </span>
        </div>
        <button
          onClick={() => handleAddTask('backlog')}
          className="inline-flex items-center gap-1.5 text-xs md:text-sm px-3 py-1.5 rounded-full bg-emerald-500 text-emerald-950 font-medium shadow-soft hover:brightness-110 active:scale-[0.98] transition"
        >
          <span className="text-base leading-none">＋</span>
          <span>New Task</span>
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {STATUSES.map((column) => (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              tasks={tasksByStatus[column.id]}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onAddTask={() => handleAddTask(column.id)}
            />
          ))}
        </div>
      </DndContext>

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onSave={handleSaveTask}
          onCancel={handleCancelEdit}
        />
      )}
    </div>
  )
}

export default KanbanBoard
