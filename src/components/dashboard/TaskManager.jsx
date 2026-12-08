import { useMemo, useState } from 'react'

const emptyForm = {
  title: '',
  details: '',
  dueDate: '',
  priority: 'medium',
}

const priorityOrder = { high: 0, medium: 1, low: 2 }

function formatDueDate(value) {
  if (!value) return 'No due date'

  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return 'No due date'

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
  }).format(date)
}

function getDueState(value, completed) {
  if (!value || completed) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(`${value}T00:00:00`)

  if (Number.isNaN(due.getTime())) return null
  if (due < today) return 'Overdue'
  if (due.getTime() === today.getTime()) return 'Due today'
  return null
}

function TaskManager({
  tasks = [],
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onToggleTask,
}) {
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')

  const counts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter((task) => !task.completed).length,
    completed: tasks.filter((task) => task.completed).length,
  }), [tasks])

  const visibleTasks = useMemo(() => {
    return [...tasks]
      .filter((task) => {
        if (filter === 'active') return !task.completed
        if (filter === 'completed') return task.completed
        return true
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed)
        const priorityDifference = (priorityOrder[a.priority] ?? 1) - (priorityOrder[b.priority] ?? 1)
        if (priorityDifference !== 0) return priorityDifference
        if (a.dueDate && b.dueDate && a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate)
        if (a.dueDate && !b.dueDate) return -1
        if (!a.dueDate && b.dueDate) return 1
        return (b.createdAt || 0) - (a.createdAt || 0)
      })
  }, [tasks, filter])

  const openNewTaskForm = () => {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
    setShowForm(true)
  }

  const openEditTaskForm = (task) => {
    setEditingId(task.id)
    setForm({
      title: task.title || '',
      details: task.details || '',
      dueDate: task.dueDate || '',
      priority: ['low', 'medium', 'high'].includes(task.priority) ? task.priority : 'medium',
    })
    setFormError('')
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const title = form.title.trim()
    const details = form.details.trim()

    if (!title) {
      setFormError('Add a task title before saving.')
      return
    }

    const payload = {
      title,
      details,
      dueDate: form.dueDate,
      priority: form.priority,
    }

    if (editingId) {
      onUpdateTask?.(editingId, payload)
    } else {
      onAddTask?.(payload)
    }

    closeForm()
  }

  const handleDelete = (task) => {
    const confirmed = window.confirm(`Delete “${task.title}”?`)
    if (confirmed) {
      onDeleteTask?.(task.id)
      if (editingId === task.id) closeForm()
    }
  }

  return (
    <section id="tasks" className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_4px_16px_#00000006] sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Plan your next move</p>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">Tasks</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Keep assignments and study priorities in one place.</p>
        </div>
        <button
          type="button"
          onClick={openNewTaskForm}
          className="rounded-full bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-[var(--page)] transition hover:opacity-80"
        >
          + Add task
        </button>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { key: 'all', label: 'All tasks' },
          { key: 'active', label: 'To do' },
          { key: 'completed', label: 'Done' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            aria-pressed={filter === item.key}
            className={`rounded-xl border px-3 py-3 text-left transition ${filter === item.key ? 'border-[var(--accent)] bg-[var(--accent-soft)]/20' : 'border-[var(--border)] hover:bg-[var(--page)]'}`}
          >
            <span className="block text-lg font-semibold tabular-nums text-[var(--ink)]">{counts[item.key]}</span>
            <span className="mt-0.5 block text-xs text-[var(--muted)]">{item.label}</span>
          </button>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--page)] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-[var(--ink)]">{editingId ? 'Edit task' : 'New task'}</h3>
            <button type="button" onClick={closeForm} className="rounded-lg px-2 py-1 text-lg text-[var(--muted)] hover:bg-[var(--border)]" aria-label="Close task form">×</button>
          </div>

          <div>
            <label htmlFor="task-title" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">Task title</label>
            <input
              id="task-title"
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              maxLength={80}
              placeholder="e.g. Revise chemical bonding"
              required
              autoFocus
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label htmlFor="task-details" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">Notes <span className="font-normal text-[var(--muted)]">(optional)</span></label>
            <textarea
              id="task-details"
              value={form.details}
              onChange={(event) => setForm((current) => ({ ...current, details: event.target.value }))}
              maxLength={240}
              rows={2}
              placeholder="Add a chapter, page range or a small reminder..."
              className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="task-due-date" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">Due date</label>
              <input
                id="task-due-date"
                type="date"
                value={form.dueDate}
                onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label htmlFor="task-priority" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">Priority</label>
              <select
                id="task-priority"
                value={form.priority}
                onChange={(event) => setForm((current) => ({ ...current, priority: event.target.value }))}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {formError && <p role="alert" className="text-sm text-red-500">{formError}</p>}

          <div className="flex flex-wrap gap-2">
            <button type="submit" className="rounded-xl bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--page)] hover:opacity-80">{editingId ? 'Save changes' : 'Create task'}</button>
            <button type="button" onClick={closeForm} className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface)]">Cancel</button>
          </div>
        </form>
      )}

      <div className="mt-5 space-y-3">
        {visibleTasks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border)] px-5 py-9 text-center">
            <div className="mb-3 text-2xl">☑</div>
            <p className="text-sm font-semibold text-[var(--ink)]">{filter === 'completed' ? 'Nothing completed yet' : filter === 'active' ? 'You are all caught up' : 'No tasks added yet'}</p>
            <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-[var(--muted)]">{filter === 'completed' ? 'Completed tasks will be kept here as a record.' : 'Add an assignment, revision target or reminder to give your next study session a direction.'}</p>
            {filter === 'all' && !showForm && <button type="button" onClick={openNewTaskForm} className="mt-4 text-sm font-semibold text-[var(--accent)] hover:underline">Create your first task →</button>}
          </div>
        ) : visibleTasks.map((task) => {
          const dueState = getDueState(task.dueDate, task.completed)
          const priorityLabel = task.priority === 'high' ? 'High' : task.priority === 'low' ? 'Low' : 'Medium'

          return (
            <article key={task.id} className={`rounded-xl border border-[var(--border)] p-4 transition hover:bg-[var(--page)] ${task.completed ? 'opacity-75' : ''}`}>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={Boolean(task.completed)}
                  onChange={() => onToggleTask?.(task.id)}
                  aria-label={`${task.completed ? 'Reopen' : 'Complete'} ${task.title}`}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className={`break-words text-sm font-semibold text-[var(--ink)] ${task.completed ? 'line-through' : ''}`}>{task.title}</h3>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${task.priority === 'high' ? 'bg-red-500/10 text-red-500' : task.priority === 'low' ? 'bg-[var(--page)] text-[var(--muted)]' : 'bg-[var(--accent-soft)]/25 text-[var(--ink)]'}`}>{priorityLabel} priority</span>
                  </div>
                  {task.details && <p className="mt-1.5 whitespace-pre-wrap break-words text-xs leading-relaxed text-[var(--muted)]">{task.details}</p>}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--muted)]">
                    <span>{formatDueDate(task.dueDate)}</span>
                    {dueState && <span className={dueState === 'Overdue' ? 'font-semibold text-red-500' : 'font-semibold text-[var(--accent)]'}>{dueState}</span>}
                    {task.completed && <span className="font-medium text-[var(--accent)]">Completed</span>}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex justify-end gap-3 border-t border-[var(--border)] pt-3">
                <button type="button" onClick={() => openEditTaskForm(task)} className="text-xs font-medium text-[var(--muted)] transition hover:text-[var(--ink)]">Edit</button>
                <button type="button" onClick={() => handleDelete(task)} className="text-xs font-medium text-[var(--muted)] transition hover:text-red-500">Delete</button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default TaskManager
