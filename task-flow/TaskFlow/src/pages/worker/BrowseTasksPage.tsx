import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Lock, Search } from 'lucide-react';
import { PortalLayout } from '../../components/PortalLayout';
import { TaskDetailDrawer } from '../../components/TaskDetailDrawer';
import { TASK_CATEGORIES, TASK_DIFFICULTIES } from '../../config';
import { useApp } from '../../context/AppContext';
import { Task } from '../../types';
import { formatCurrency } from '../../utils/format';

type SortOption = 'newest' | 'highest_reward' | 'easiest';
type RewardFilter = 'all' | 'under_5' | '5_to_10' | 'over_10';

export function BrowseTasksPage() {
  const { tasks, assignments, currentWorker, claimTask } = useApp();
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [rewardFilter, setRewardFilter] = useState<RewardFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const workerAssignmentsByTask = useMemo(() => {
    const map = new Map<string, string>();
    assignments
      .filter((a) => a.workerId === currentWorker.id)
      .forEach((a) => map.set(a.taskId, a.status));
    return map;
  }, [assignments, currentWorker.id]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const difficultyRank = { Easy: 1, Medium: 2, Hard: 3 };

    return tasks
      .filter((t) => t.status === 'active')
      .filter((t) => {
        if (
          query &&
          !t.title.toLowerCase().includes(query) &&
          !t.description.toLowerCase().includes(query) &&
          !t.category.toLowerCase().includes(query)
        ) {
          return false;
        }
        if (categoryFilter !== 'all' && t.category !== categoryFilter) {
          return false;
        }
        if (difficultyFilter !== 'all' && t.difficulty !== difficultyFilter) {
          return false;
        }
        if (rewardFilter === 'under_5' && t.reward >= 5) return false;
        if (rewardFilter === '5_to_10' && (t.reward < 5 || t.reward > 10)) return false;
        if (rewardFilter === 'over_10' && t.reward <= 10) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'highest_reward') return b.reward - a.reward;
        if (sortBy === 'easiest') {
          return difficultyRank[a.difficulty] - difficultyRank[b.difficulty];
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [tasks, searchQuery, categoryFilter, difficultyFilter, rewardFilter, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setDifficultyFilter('all');
    setRewardFilter('all');
    setSortBy('newest');
  };

  return (
    <PortalLayout role="worker" pageTitle="Browse Tasks">
      <div className="space-y-6">
        {/* Search & Filter Toolbar */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks by title or keyword..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All Categories</option>
                {TASK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by reward"
                value={rewardFilter}
                onChange={(e) => setRewardFilter(e.target.value as RewardFilter)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
              >
                <option value="all">Any Reward</option>
                <option value="under_5">Under $5.00</option>
                <option value="5_to_10">$5.00 – $10.00</option>
                <option value="over_10">Over $10.00</option>
              </select>
            </div>

            <div className="md:col-span-3 flex gap-2">
              <select
                aria-label="Filter by difficulty"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="w-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
              >
                <option value="all">Difficulty</option>
                {TASK_DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                aria-label="Sort tasks"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
              >
                <option value="newest">Newest</option>
                <option value="highest_reward">Top Reward</option>
                <option value="easiest">Easiest</option>
              </select>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span className="tabular-nums">
              Showing {filteredTasks.length} available tasks
            </span>
            {(searchQuery ||
              categoryFilter !== 'all' ||
              difficultyFilter !== 'all' ||
              rewardFilter !== 'all') && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-medium text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Task Cards Grid */}
        {filteredTasks.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <h3 className="text-base font-semibold text-slate-900">
              No matching tasks found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search keywords or clearing category and reward filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredTasks.map((task) => {
              const remaining = Math.max(0, task.maxCompletions - task.completionCount);
              const myAssignmentStatus = workerAssignmentsByTask.get(task.id);
              const reservedByOther =
                Boolean(task.reservedByWorkerId) &&
                task.reservedByWorkerId !== currentWorker.id;

              return (
                <div
                  key={task.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedTask(task)}
                        className="text-left text-base font-semibold text-slate-900 transition-colors hover:text-blue-600"
                      >
                        {task.title}
                      </button>
                      <span className="font-mono text-lg font-bold text-emerald-700 tabular-nums shrink-0">
                        {formatCurrency(task.reward)}
                      </span>
                    </div>

                    {/* Zero-pill quiet metadata line */}
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{task.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {task.estimatedMinutes} min
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {remaining} of {task.maxCompletions} slots open
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {task.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedTask(task)}
                      className="text-xs font-semibold text-slate-700 hover:text-blue-600"
                    >
                      View Instructions
                    </button>

                    {myAssignmentStatus ? (
                      <button
                        type="button"
                        onClick={() => setSelectedTask(task)}
                        className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 whitespace-nowrap"
                      >
                        Claimed ({myAssignmentStatus.replace('_', ' ')})
                      </button>
                    ) : reservedByOther ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
                        <Lock className="h-3.5 w-3.5" />
                        Reserved by another worker
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={remaining === 0 || currentWorker.status === 'suspended'}
                        onClick={() => claimTask(task.id)}
                        className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 whitespace-nowrap"
                      >
                        Claim Task
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <TaskDetailDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </PortalLayout>
  );
}
