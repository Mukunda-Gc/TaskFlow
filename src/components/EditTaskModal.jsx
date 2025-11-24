import { useEffect, useState } from 'react'
import { STATUSES } from '../data/initialData'

function EditTaskModal({ task, onSave, onCancel }) {
  const [form, setForm] = useState(task)

  useEffect(() => {
    setForm(task)
  }, [task])

  const isNew = !task.id

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const trimmedTitle = (form.title || '').trim()
    const generatedId =
      form.id && form.id.trim()
        ? form.id.trim()
        : `T-${Math.floor(Math.random() * 900 + 100)}`
    const updated = {
      ...form,
      id: generatedId,
      title: trimmedTitle || 'Untitled task',
    }
    onSave(updated)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm">
      <div className="w-full max-w-md mx-3 rounded-2xl bg-slate-900 border border-slate-700 shadow-soft">
        <header className="px-4 pt-3 pb-2 border-b border-slate-800 flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">
            {isNew ? 'Create Task' : 'Edit Task'}
          </h2>
          <button
            onClick={onCancel}
            className="text-xs text-slate-400 hover:text-slate-100 px-2 py-1 rounded-full hover:bg-slate-800"
          >
            Esc
          </button>
        </header>

        <form onSubmit={handleSubmit} className="px-4 pt-3 pb-4 space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1 col-span-2">
              <span className="text-[11px] text-slate-300">Title</span>
              <input
                name="title"
                value={form.title || ''}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Task title"
                autoFocus
              />
            </label>

            <label className="space-y-1 col-span-2">
              <span className="text-[11px] text-slate-300">Description</span>
              <textarea
                name="description"
                value={form.description || ''}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-2 py-1.5 text-xs resize-none focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Short description of the task"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[11px] text-slate-300">Status</span>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
              >
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[11px] text-slate-300">Assignee</span>
              <input
                name="assignee"
                value={form.assignee || ''}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Name"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[11px] text-slate-300">Priority</span>
              <select
                name="priority"
                value={form.priority || 'medium'}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[11px] text-slate-300">Due</span>
              <input
                name="due"
                value={form.due || ''}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Today, Tomorrow..."
              />
            </label>

            <label className="space-y-1">
              <span className="text-[11px] text-slate-300">Tag</span>
              <input
                name="tag"
                value={form.tag || ''}
                onChange={handleChange}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Frontend, DevOps..."
              />
            </label>
          </div>

          <div className="pt-1 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1.5 rounded-full text-[11px] text-slate-300 hover:text-slate-50 bg-slate-800/80 hover:bg-slate-700/90"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-full text-[11px] font-medium bg-emerald-500 text-emerald-950 hover:brightness-110 shadow-soft"
            >
              {isNew ? 'Create' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditTaskModal
