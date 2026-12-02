import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { APP_CONFIG } from '../config';
import {
  DEMO_USERS,
  INITIAL_ASSIGNMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SUBMISSIONS,
  INITIAL_TASKS,
  INITIAL_TRANSACTIONS,
  INITIAL_WITHDRAWALS,
  INITIAL_WORKERS,
} from '../data/mockData';
import {
  Notification,
  Submission,
  SubmissionStatus,
  Task,
  TaskAssignment,
  TaskStatus,
  Transaction,
  User,
  UserRole,
  WithdrawalMethod,
  WithdrawalRequest,
  Worker,
} from '../types';
import { formatCurrency, generateId } from '../utils/format';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

interface PersistedState {
  currentRole: UserRole | null;
  currentWorkerId: string;
  workers: Worker[];
  tasks: Task[];
  assignments: TaskAssignment[];
  submissions: Submission[];
  transactions: Transaction[];
  withdrawals: WithdrawalRequest[];
  notifications: Notification[];
}

interface SubmitWorkPayload {
  completionNotes: string;
  evidenceUrl: string;
  fileName?: string;
  filePreviewUrl?: string;
  fileType?: string;
}

export type CreateTaskInput = Omit<
  Task,
  'id' | 'completionCount' | 'assignedCount' | 'createdAt' | 'reservedByWorkerId'
>;

interface AppContextValue {
  currentRole: UserRole | null;
  currentUser: User | null;
  currentWorker: Worker;
  workers: Worker[];
  tasks: Task[];
  assignments: TaskAssignment[];
  submissions: Submission[];
  transactions: Transaction[];
  withdrawals: WithdrawalRequest[];
  notifications: Notification[];
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  loginAs: (role: UserRole) => void;
  switchRole: (role: UserRole) => void;
  logout: () => void;
  resetDemoData: () => void;
  claimTask: (taskId: string) => { ok: boolean; message: string; assignmentId?: string };
  submitWork: (assignmentId: string, payload: SubmitWorkPayload) => { ok: boolean; message: string };
  reviewSubmission: (
    submissionId: string,
    decision: Extract<SubmissionStatus, 'approved' | 'rejected' | 'changes_requested'>,
    feedback?: string
  ) => void;
  createTask: (input: CreateTaskInput) => Task;
  updateTask: (taskId: string, updates: Partial<CreateTaskInput>) => void;
  setTaskStatus: (taskId: string, status: TaskStatus) => void;
  toggleWorkerStatus: (workerId: string) => void;
  requestWithdrawal: (
    amount: number,
    method: WithdrawalMethod,
    accountDetails: string
  ) => { ok: boolean; message: string };
  processWithdrawal: (
    requestId: string,
    decision: 'approved' | 'rejected',
    reason?: string
  ) => void;
  updateWorkerProfile: (updates: Partial<Worker>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const DEFAULT_STATE: PersistedState = {
  currentRole: null,
  currentWorkerId: 'w-101',
  workers: INITIAL_WORKERS,
  tasks: INITIAL_TASKS,
  assignments: INITIAL_ASSIGNMENTS,
  submissions: INITIAL_SUBMISSIONS,
  transactions: INITIAL_TRANSACTIONS,
  withdrawals: INITIAL_WITHDRAWALS,
  notifications: INITIAL_NOTIFICATIONS,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKey);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      currentRole: parsed.currentRole ?? null,
      currentWorkerId: parsed.currentWorkerId || 'w-101',
      workers: Array.isArray(parsed.workers) && parsed.workers.length > 0 ? parsed.workers : INITIAL_WORKERS,
      tasks: Array.isArray(parsed.tasks) && parsed.tasks.length > 0 ? parsed.tasks : INITIAL_TASKS,
      assignments: Array.isArray(parsed.assignments) ? parsed.assignments : INITIAL_ASSIGNMENTS,
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions : INITIAL_SUBMISSIONS,
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : INITIAL_TRANSACTIONS,
      withdrawals: Array.isArray(parsed.withdrawals) ? parsed.withdrawals : INITIAL_WITHDRAWALS,
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : INITIAL_NOTIFICATIONS,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [state]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const pushToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = generateId('TST');
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  };

  const currentWorker = useMemo(() => {
    return (
      state.workers.find((w) => w.id === state.currentWorkerId) ||
      state.workers[0]
    );
  }, [state.workers, state.currentWorkerId]);

  const currentUser: User | null = useMemo(() => {
    if (!state.currentRole) return null;
    if (state.currentRole === 'admin') {
      return DEMO_USERS.admin;
    }
    return {
      ...DEMO_USERS.worker,
      id: currentWorker.id,
      name: currentWorker.name,
      email: currentWorker.email,
      avatarUrl: currentWorker.avatarUrl,
    };
  }, [state.currentRole, currentWorker]);

  const loginAs = (role: UserRole) => {
    setState((prev) => ({ ...prev, currentRole: role }));
    pushToast({
      type: 'info',
      title: role === 'worker' ? 'Signed in as Worker Demo' : 'Signed in as Admin Demo',
      description:
        role === 'worker'
          ? 'Viewing Elena Rostova’s contributor workspace.'
          : 'Viewing Marcus Vance’s operations console.',
    });
  };

  const switchRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, currentRole: role }));
    pushToast({
      type: 'info',
      title: `Switched to ${role === 'worker' ? 'Worker Portal' : 'Admin Dashboard'}`,
      description: 'Shared workspace state stays synchronized across both views.',
    });
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentRole: null }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(APP_CONFIG.storageKey);
    setState({
      ...DEFAULT_STATE,
      currentRole: state.currentRole,
    });
    pushToast({
      type: 'info',
      title: 'Demo state restored',
      description: 'All tasks, submissions, balances, and payouts were reset to defaults.',
    });
  };

  const claimTask = (taskId: string) => {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) {
      return { ok: false, message: 'Task not found.' };
    }
    if (currentWorker.status === 'suspended') {
      pushToast({
        type: 'error',
        title: 'Account suspended',
        description: 'Suspended worker accounts cannot claim new tasks.',
      });
      return { ok: false, message: 'Your demo account is currently suspended.' };
    }
    if (task.status !== 'active') {
      return { ok: false, message: 'This task is not accepting new claims.' };
    }
    if (task.completionCount >= task.maxCompletions) {
      return { ok: false, message: 'All completion slots have been filled.' };
    }
    const existing = state.assignments.find(
      (a) => a.taskId === taskId && a.workerId === currentWorker.id
    );
    if (existing) {
      pushToast({
        type: 'info',
        title: 'Already claimed',
        description: 'This task is already in your My Tasks queue.',
      });
      return { ok: false, message: 'You have already claimed this task.' };
    }
    if (task.reservedByWorkerId && task.reservedByWorkerId !== currentWorker.id) {
      pushToast({
        type: 'error',
        title: 'Task slot reserved',
        description: 'Another worker currently holds the active reservation for this task.',
      });
      return { ok: false, message: 'Task is currently reserved by another worker.' };
    }

    const now = new Date();
    const reservedUntil = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
    const newAssignment: TaskAssignment = {
      id: generateId('ASN'),
      taskId: task.id,
      workerId: currentWorker.id,
      claimedAt: now.toISOString(),
      status: 'in_progress',
      reservedUntil,
    };

    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              assignedCount: t.assignedCount + 1,
              reservedByWorkerId: currentWorker.id,
            }
          : t
      ),
      assignments: [newAssignment, ...prev.assignments],
    }));

    pushToast({
      type: 'success',
      title: 'Task claimed & reserved',
      description: `${task.title} added to My Tasks.`,
    });

    return { ok: true, message: 'Task claimed successfully.', assignmentId: newAssignment.id };
  };

  const submitWork = (assignmentId: string, payload: SubmitWorkPayload) => {
    const assignment = state.assignments.find((a) => a.id === assignmentId);
    if (!assignment) {
      return { ok: false, message: 'Assignment not found.' };
    }
    const task = state.tasks.find((t) => t.id === assignment.taskId);
    if (!task) {
      return { ok: false, message: 'Task not found.' };
    }

    const nowIso = new Date().toISOString();
    const existingSubmission = state.submissions.find(
      (s) => s.assignmentId === assignmentId
    );

    const newSubmissionId = existingSubmission ? existingSubmission.id : generateId('SUB');

    const newSubmission: Submission = existingSubmission
      ? {
          ...existingSubmission,
          submittedAt: nowIso,
          completionNotes: payload.completionNotes,
          evidenceUrl: payload.evidenceUrl,
          fileName: payload.fileName || existingSubmission.fileName,
          filePreviewUrl: payload.filePreviewUrl || existingSubmission.filePreviewUrl,
          fileType: payload.fileType || existingSubmission.fileType,
          status: 'pending_review',
          history: [
            ...existingSubmission.history,
            {
              id: generateId('HST'),
              action: 'Resubmitted after revision',
              actor: currentWorker.name,
              timestamp: nowIso,
              note: payload.completionNotes,
            },
          ],
        }
      : {
          id: newSubmissionId,
          assignmentId,
          taskId: task.id,
          taskTitle: task.title,
          workerId: currentWorker.id,
          workerName: currentWorker.name,
          reward: task.reward,
          submittedAt: nowIso,
          completionNotes: payload.completionNotes,
          evidenceUrl: payload.evidenceUrl,
          fileName: payload.fileName,
          filePreviewUrl: payload.filePreviewUrl,
          fileType: payload.fileType,
          status: 'pending_review',
          history: [
            {
              id: generateId('HST'),
              action: 'Submitted for review',
              actor: currentWorker.name,
              timestamp: nowIso,
              note: 'Initial submission with completion notes and evidence.',
            },
          ],
        };

    const wasAlreadyPending = existingSubmission?.status === 'pending_review';

    const adminNotification: Notification = {
      id: generateId('NTF'),
      roleTarget: 'admin',
      title: `New submission: ${task.id}`,
      message: `${currentWorker.name} submitted "${task.title}" for review.`,
      timestamp: nowIso,
      read: false,
      linkTo: '/admin/reviews',
    };

    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === assignmentId ? { ...a, status: 'pending_review' } : a
      ),
      submissions: existingSubmission
        ? prev.submissions.map((s) => (s.id === existingSubmission.id ? newSubmission : s))
        : [newSubmission, ...prev.submissions],
      workers: prev.workers.map((w) =>
        w.id === currentWorker.id && !wasAlreadyPending
          ? { ...w, pendingEarnings: Number((w.pendingEarnings + task.reward).toFixed(2)) }
          : w
      ),
      notifications: [adminNotification, ...prev.notifications],
    }));

    pushToast({
      type: 'success',
      title: 'Work submitted for review',
      description: `${task.title} is now in the admin QA review queue.`,
    });

    return { ok: true, message: 'Submission received.' };
  };

  const reviewSubmission = (
    submissionId: string,
    decision: Extract<SubmissionStatus, 'approved' | 'rejected' | 'changes_requested'>,
    feedback?: string
  ) => {
    const submission = state.submissions.find((s) => s.id === submissionId);
    if (!submission) return;
    if (submission.status === 'approved' && decision === 'approved') return;

    const nowIso = new Date().toISOString();
    const wasPending = submission.status === 'pending_review';
    const actionLabel =
      decision === 'approved'
        ? 'Approved'
        : decision === 'rejected'
          ? 'Rejected'
          : 'Requested changes';

    const historyEntry = {
      id: generateId('HST'),
      action: actionLabel,
      actor: DEMO_USERS.admin.name,
      timestamp: nowIso,
      note: feedback?.trim() || undefined,
    };

    const newTransaction: Transaction | null =
      decision === 'approved'
        ? {
            id: generateId('TXN'),
            workerId: submission.workerId,
            type: 'task_reward',
            description: `Approved: ${submission.taskTitle} (${submission.taskId})`,
            amount: submission.reward,
            status: 'completed',
            date: nowIso,
            referenceId: submission.id,
          }
        : null;

    const workerNotification: Notification = {
      id: generateId('NTF'),
      roleTarget: 'worker',
      title:
        decision === 'approved'
          ? `Submission approved (+${formatCurrency(submission.reward)})`
          : decision === 'rejected'
            ? `Submission rejected: ${submission.taskId}`
            : `Revision requested: ${submission.taskId}`,
      message:
        feedback?.trim() ||
        `"${submission.taskTitle}" was marked as ${actionLabel.toLowerCase()}.`,
      timestamp: nowIso,
      read: false,
      linkTo: '/worker/my-tasks',
    };

    setState((prev) => ({
      ...prev,
      submissions: prev.submissions.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              status: decision,
              adminFeedback: feedback?.trim() || s.adminFeedback,
              reviewedAt: nowIso,
              history: [...s.history, historyEntry],
            }
          : s
      ),
      assignments: prev.assignments.map((a) =>
        a.id === submission.assignmentId ? { ...a, status: decision } : a
      ),
      tasks: prev.tasks.map((t) => {
        if (t.id !== submission.taskId) return t;
        const nextCompletionCount =
          decision === 'approved' ? t.completionCount + 1 : t.completionCount;
        const releaseReservation =
          t.reservedByWorkerId === submission.workerId && decision !== 'changes_requested';
        return {
          ...t,
          completionCount: nextCompletionCount,
          reservedByWorkerId: releaseReservation ? null : t.reservedByWorkerId,
        };
      }),
      workers: prev.workers.map((w) => {
        if (w.id !== submission.workerId) return w;
        const pendingDelta = wasPending ? -submission.reward : 0;
        const nextPending = Math.max(0, Number((w.pendingEarnings + pendingDelta).toFixed(2)));
        if (decision === 'approved') {
          return {
            ...w,
            completedTasks: w.completedTasks + 1,
            pendingEarnings: nextPending,
            totalEarnings: Number((w.totalEarnings + submission.reward).toFixed(2)),
            availableBalance: Number((w.availableBalance + submission.reward).toFixed(2)),
          };
        }
        return {
          ...w,
          pendingEarnings: nextPending,
        };
      }),
      transactions: newTransaction ? [newTransaction, ...prev.transactions] : prev.transactions,
      notifications: [workerNotification, ...prev.notifications],
    }));

    pushToast({
      type: decision === 'approved' ? 'success' : 'info',
      title: `Submission ${actionLabel.toLowerCase()}`,
      description:
        decision === 'approved'
          ? `${formatCurrency(submission.reward)} credited to ${submission.workerName}.`
          : `${submission.workerName} has been notified with your review feedback.`,
    });
  };

  const createTask = (input: CreateTaskInput) => {
    const newTask: Task = {
      ...input,
      id: generateId('TSK'),
      completionCount: 0,
      assignedCount: 0,
      createdAt: new Date().toISOString(),
      reservedByWorkerId: null,
    };

    const workerNotification: Notification = {
      id: generateId('NTF'),
      roleTarget: 'worker',
      title: `New task posted: ${formatCurrency(newTask.reward)}`,
      message: `${newTask.title} (${newTask.category}) is now open in Marketplace.`,
      timestamp: newTask.createdAt,
      read: false,
      linkTo: '/worker/browse',
    };

    setState((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
      notifications:
        newTask.status === 'active'
          ? [workerNotification, ...prev.notifications]
          : prev.notifications,
    }));

    pushToast({
      type: 'success',
      title: 'Task created',
      description: `${newTask.title} (${newTask.id}) published to catalog.`,
    });

    return newTask;
  };

  const updateTask = (taskId: string, updates: Partial<CreateTaskInput>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
    }));
    pushToast({
      type: 'success',
      title: 'Task updated',
      description: `Changes saved for ${taskId}.`,
    });
  };

  const setTaskStatus = (taskId: string, status: TaskStatus) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
    }));
    pushToast({
      type: 'info',
      title: `Task marked ${status}`,
      description: `Status for ${taskId} updated to ${status}.`,
    });
  };

  const toggleWorkerStatus = (workerId: string) => {
    const target = state.workers.find((w) => w.id === workerId);
    if (!target) return;
    const nextStatus = target.status === 'active' ? 'suspended' : 'active';
    setState((prev) => ({
      ...prev,
      workers: prev.workers.map((w) =>
        w.id === workerId ? { ...w, status: nextStatus } : w
      ),
    }));
    pushToast({
      type: nextStatus === 'active' ? 'success' : 'info',
      title:
        nextStatus === 'active'
          ? `${target.name} reactivated`
          : `${target.name} suspended`,
      description: `Worker account status changed to ${nextStatus}.`,
    });
  };

  const requestWithdrawal = (
    amount: number,
    method: WithdrawalMethod,
    accountDetails: string
  ) => {
    if (currentWorker.status === 'suspended') {
      return { ok: false, message: 'Suspended accounts cannot request payouts.' };
    }
    if (Number.isNaN(amount) || amount <= 0) {
      return { ok: false, message: 'Enter a valid withdrawal amount greater than $0.00.' };
    }
    if (amount > currentWorker.availableBalance) {
      return {
        ok: false,
        message: `Requested amount exceeds available balance (${formatCurrency(
          currentWorker.availableBalance
        )}).`,
      };
    }
    if (!accountDetails.trim()) {
      return { ok: false, message: 'Please provide payment account details.' };
    }

    const nowIso = new Date().toISOString();
    const requestId = generateId('WDR');
    const newRequest: WithdrawalRequest = {
      id: requestId,
      workerId: currentWorker.id,
      workerName: currentWorker.name,
      workerEmail: currentWorker.email,
      amount: Number(amount.toFixed(2)),
      method,
      accountDetails: accountDetails.trim(),
      status: 'pending',
      requestedAt: nowIso,
    };

    const newTransaction: Transaction = {
      id: generateId('TXN'),
      workerId: currentWorker.id,
      type: 'withdrawal',
      description: `Withdrawal request via ${method} (${accountDetails.trim()})`,
      amount: -Number(amount.toFixed(2)),
      status: 'pending',
      date: nowIso,
      referenceId: requestId,
    };

    const adminNotification: Notification = {
      id: generateId('NTF'),
      roleTarget: 'admin',
      title: `Withdrawal request: ${formatCurrency(amount)}`,
      message: `${currentWorker.name} requested a ${method} payout.`,
      timestamp: nowIso,
      read: false,
      linkTo: '/admin/payments',
    };

    setState((prev) => ({
      ...prev,
      workers: prev.workers.map((w) =>
        w.id === currentWorker.id
          ? {
              ...w,
              availableBalance: Number((w.availableBalance - amount).toFixed(2)),
            }
          : w
      ),
      withdrawals: [newRequest, ...prev.withdrawals],
      transactions: [newTransaction, ...prev.transactions],
      notifications: [adminNotification, ...prev.notifications],
    }));

    pushToast({
      type: 'success',
      title: 'Withdrawal request submitted',
      description: `${formatCurrency(amount)} queued for admin payout approval.`,
    });

    return { ok: true, message: 'Withdrawal request created.' };
  };

  const processWithdrawal = (
    requestId: string,
    decision: 'approved' | 'rejected',
    reason?: string
  ) => {
    const req = state.withdrawals.find((r) => r.id === requestId);
    if (!req || req.status !== 'pending') return;

    const nowIso = new Date().toISOString();

    const workerNotification: Notification = {
      id: generateId('NTF'),
      roleTarget: 'worker',
      title:
        decision === 'approved'
          ? `Payout approved (${formatCurrency(req.amount)})`
          : `Payout rejected (${formatCurrency(req.amount)})`,
      message:
        decision === 'approved'
          ? `Your ${req.method} payout request (${req.id}) has been approved.`
          : reason?.trim() || `Your payout request (${req.id}) was declined.`,
      timestamp: nowIso,
      read: false,
      linkTo: '/worker/wallet',
    };

    setState((prev) => ({
      ...prev,
      withdrawals: prev.withdrawals.map((w) =>
        w.id === requestId
          ? {
              ...w,
              status: decision,
              processedAt: nowIso,
              rejectionReason: decision === 'rejected' ? reason?.trim() : undefined,
            }
          : w
      ),
      transactions: prev.transactions.map((t) =>
        t.referenceId === requestId
          ? {
              ...t,
              status: decision === 'approved' ? 'completed' : 'rejected',
              description:
                decision === 'approved'
                  ? `Payout approved via ${req.method} (${req.accountDetails})`
                  : `Payout declined (${reason?.trim() || 'Returned to available balance'})`,
            }
          : t
      ),
      workers: prev.workers.map((w) => {
        if (w.id !== req.workerId) return w;
        if (decision === 'approved') {
          return {
            ...w,
            withdrawnAmount: Number((w.withdrawnAmount + req.amount).toFixed(2)),
          };
        }
        return {
          ...w,
          availableBalance: Number((w.availableBalance + req.amount).toFixed(2)),
        };
      }),
      notifications: [workerNotification, ...prev.notifications],
    }));

    pushToast({
      type: decision === 'approved' ? 'success' : 'info',
      title: `Payout ${decision}`,
      description:
        decision === 'approved'
          ? `${formatCurrency(req.amount)} marked as paid to ${req.workerName}.`
          : `${formatCurrency(req.amount)} returned to ${req.workerName}'s available balance.`,
    });
  };

  const updateWorkerProfile = (updates: Partial<Worker>) => {
    setState((prev) => ({
      ...prev,
      workers: prev.workers.map((w) =>
        w.id === currentWorker.id ? { ...w, ...updates } : w
      ),
    }));
    pushToast({
      type: 'success',
      title: 'Profile preferences saved',
      description: 'Your worker profile and payout settings have been updated.',
    });
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    if (!state.currentRole) return;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.roleTarget === state.currentRole ? { ...n, read: true } : n
      ),
    }));
  };

  return (
    <AppContext.Provider
      value={{
        currentRole: state.currentRole,
        currentUser,
        currentWorker,
        workers: state.workers,
        tasks: state.tasks,
        assignments: state.assignments,
        submissions: state.submissions,
        transactions: state.transactions,
        withdrawals: state.withdrawals,
        notifications: state.notifications,
        toasts,
        dismissToast,
        pushToast,
        loginAs,
        switchRole,
        logout,
        resetDemoData,
        claimTask,
        submitWork,
        reviewSubmission,
        createTask,
        updateTask,
        setTaskStatus,
        toggleWorkerStatus,
        requestWithdrawal,
        processWithdrawal,
        updateWorkerProfile,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
