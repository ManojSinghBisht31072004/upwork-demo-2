import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye, Pause, Pencil, Play, Plus, Search, XCircle } from 'lucide-react';
import { Modal, SlideDrawer } from '../../components/ModalDrawer';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { TASK_CATEGORIES, TASK_DIFFICULTIES } from '../../config';
import { CreateTaskInput, useApp } from '../../context/AppContext';
import { Task, TaskCategory, TaskDifficulty, TaskStatus } from '../../types';
import { formatCurrency, formatShortDate } from '../../utils/format';

const EMPTY_FORM: CreateTaskInput = {
  title: '',
  category: 'Website Testing',
  description: '',
  instructions: [''],
  reward: 8.0,
  maxCompletions: 25,
  estimatedMinutes: 20,
  difficulty: 'Medium',
  startDate: '2026-12-02',
  endDate: '2026-12-30',
  requiredEvidence: '',
  status: 'active',
};

export function AdminTasksPage() {
  const { tasks, createTask, updateTask, setTaskStatus } = useApp();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const [formOpen, setFormOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [formState, setFormState] = useState<CreateTaskInput>(EMPTY_FORM);
  const [instructionsText, setInstructionsText] = useState('');
  const [viewTask, setViewTask] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (
        q &&
        !t.title.toLowerCase().includes(q) &&
        !t.id.toLowerCase().includes(q) &&
        !t.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, search, statusFilter, categoryFilter]);

  const openCreateModal = () => {
    setEditingTaskId(null);
    setFormState(EMPTY_FORM);
    setInstructionsText(
      'Open the assigned staging environment.\nComplete all verification steps.\nAttach screenshot or shareable report link.'
    );
    setFormOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTaskId(task.id);
    setFormState({
      title: task.title,
      category: task.category,
      description: task.description,
      instructions: task.instructions,
      reward: task.reward,
      maxCompletions: task.maxCompletions,
      estimatedMinutes: task.estimatedMinutes,
      difficulty: task.difficulty,
      startDate: task.startDate,
      endDate: task.endDate,
      requiredEvidence: task.requiredEvidence,
      status: task.status,
    });
    setInstructionsText(task.instructions.join('\n'));
    setFormOpen(true);
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedInstructions = instructionsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload: CreateTaskInput = {
      ...formState,
      instructions:
        parsedInstructions.length > 0
          ? parsedInstructions
          : ['Follow the task brief and submit verifiable evidence.'],
    };

    if (editingTaskId) {
      updateTask(editingTaskId, payload);
    } else {
      createTask(payload);
    }

    setFormOpen(false);
  };

  return (
    <PortalLayout role="admin" pageTitle="Task Management">
      <div className="space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks by ID or title..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | TaskStatus)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="closed">Closed</option>
            </select>

            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Categories</option>
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Create Task</span>
          </button>
        </div>

        {/* Task Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Task</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Reward</th>
                  <th className="px-5 py-3.5 text-right">Assigned</th>
                  <th className="px-5 py-3.5 text-right">Completions</th>
                  <th className="px-5 py-3.5">Created</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-sm text-slate-500"
                    >
                      No tasks match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={() => setViewTask(task)}
                          className="text-left font-semibold text-slate-900 hover:text-blue-600"
                        >
                          {task.title}
                        </button>
                        <p className="mt-0.5 text-xs text-slate-500">
                          <span className="font-mono">{task.id}</span> · {task.category} ·{' '}
                          {task.difficulty}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={task.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatCurrency(task.reward)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-slate-700 tabular-nums">
                        {task.assignedCount}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                        {task.completionCount} / {task.maxCompletions}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                        {formatShortDate(task.createdAt)}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewTask(task)}
                            title="View details"
                            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(task)}
                            title="Edit task"
                            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          {task.status === 'active' ? (
                            <button
                              type="button"
                              onClick={() => setTaskStatus(task.id, 'paused')}
                              title="Pause task"
                              className="rounded-md p-1.5 text-amber-600 hover:bg-amber-50"
                            >
                              <Pause className="h-4 w-4" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setTaskStatus(task.id, 'active')}
                              title="Activate task"
                              className="rounded-md p-1.5 text-emerald-600 hover:bg-emerald-50"
                            >
                              <Play className="h-4 w-4" />
                            </button>
                          )}
                          {task.status !== 'closed' && (
                            <button
                              type="button"
                              onClick={() => setTaskStatus(task.id, 'closed')}
                              title="Close task"
                              className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create / Edit Task Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingTaskId ? `Edit Task (${editingTaskId})` : 'Create New Task'}
        subtitle="Configure task parameters, reward, capacity, and evidence rules."
        maxWidthClass="max-w-2xl"
      >
        <form onSubmit={handleSaveTask} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">
                Task Title *
              </label>
              <input
                type="text"
                value={formState.title}
                onChange={(e) =>
                  setFormState((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="e.g. Audit Checkout Flow on Mobile Safari"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Category *
              </label>
              <select
                value={formState.category}
                onChange={(e) =>
                  setFormState((p) => ({
                    ...p,
                    category: e.target.value as TaskCategory,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
              >
                {TASK_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Difficulty *
              </label>
              <select
                value={formState.difficulty}
                onChange={(e) =>
                  setFormState((p) => ({
                    ...p,
                    difficulty: e.target.value as TaskDifficulty,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
              >
                {TASK_DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Reward per Completion (USD) *
              </label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                value={formState.reward}
                onChange={(e) =>
                  setFormState((p) => ({
                    ...p,
                    reward: Number.parseFloat(e.target.value) || 0,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Maximum Completions *
              </label>
              <input
                type="number"
                min="1"
                value={formState.maxCompletions}
                onChange={(e) =>
                  setFormState((p) => ({
                    ...p,
                    maxCompletions: Number.parseInt(e.target.value, 10) || 1,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Estimated Time (minutes) *
              </label>
              <input
                type="number"
                min="1"
                value={formState.estimatedMinutes}
                onChange={(e) =>
                  setFormState((p) => ({
                    ...p,
                    estimatedMinutes: Number.parseInt(e.target.value, 10) || 5,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Initial Status *
              </label>
              <select
                value={formState.status}
                onChange={(e) =>
                  setFormState((p) => ({
                    ...p,
                    status: e.target.value as TaskStatus,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Start Date *
              </label>
              <input
                type="date"
                value={formState.startDate}
                onChange={(e) =>
                  setFormState((p) => ({ ...p, startDate: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                End Date *
              </label>
              <input
                type="date"
                value={formState.endDate}
                onChange={(e) =>
                  setFormState((p) => ({ ...p, endDate: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">
                Description *
              </label>
              <textarea
                rows={2}
                value={formState.description}
                onChange={(e) =>
                  setFormState((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="Explain the objective and expected quality standards."
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">
                Step-by-Step Instructions (one step per line) *
              </label>
              <textarea
                rows={3}
                value={instructionsText}
                onChange={(e) => setInstructionsText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">
                Required Evidence *
              </label>
              <input
                type="text"
                value={formState.requiredEvidence}
                onChange={(e) =>
                  setFormState((p) => ({ ...p, requiredEvidence: e.target.value }))
                }
                placeholder="e.g. Google Docs report link + annotated viewport screenshot"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {editingTaskId ? 'Save Changes' : 'Publish Task'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Task Details Drawer */}
      <SlideDrawer
        open={Boolean(viewTask)}
        onClose={() => setViewTask(null)}
        title={viewTask?.title || ''}
        subtitle={
          viewTask
            ? `${viewTask.id} · ${viewTask.category} · ${viewTask.difficulty}`
            : ''
        }
      >
        {viewTask && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <StatusBadge status={viewTask.status} />
              <span className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                {formatCurrency(viewTask.reward)} / completion
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
              <div>
                <p className="text-slate-500">Completions</p>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  {viewTask.completionCount} / {viewTask.maxCompletions}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Workers Assigned</p>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  {viewTask.assignedCount}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Window</p>
                <p className="mt-1 font-mono text-xs font-semibold text-slate-900">
                  {viewTask.startDate} → {viewTask.endDate}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">Description</h3>
              <p className="mt-1.5 text-sm text-slate-600">{viewTask.description}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">Instructions</h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
                {viewTask.instructions.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Required Evidence
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {viewTask.requiredEvidence}
              </p>
            </div>
          </div>
        )}
      </SlideDrawer>
    </PortalLayout>
  );
}
