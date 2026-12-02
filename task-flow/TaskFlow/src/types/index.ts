export type UserRole = 'worker' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  title: string;
  avatarUrl: string;
}

export type WorkerStatus = 'active' | 'suspended';

export type WithdrawalMethod = 'PayPal' | 'Bank Transfer' | 'Other';

export interface Worker {
  id: string;
  name: string;
  email: string;
  country: string;
  registrationDate: string;
  completedTasks: number;
  totalEarnings: number;
  pendingEarnings: number;
  availableBalance: number;
  withdrawnAmount: number;
  status: WorkerStatus;
  avatarUrl: string;
  paymentPreference: {
    method: WithdrawalMethod;
    accountDetails: string;
  };
  notificationsEnabled: {
    taskApprovals: boolean;
    newTasks: boolean;
    payoutUpdates: boolean;
  };
}

export type TaskCategory =
  | 'Website Testing'
  | 'Data Collection'
  | 'Content Research'
  | 'Surveys'
  | 'App Testing'
  | 'Other Legitimate Online Tasks';

export type TaskDifficulty = 'Easy' | 'Medium' | 'Hard';

export type TaskStatus = 'active' | 'paused' | 'closed';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  description: string;
  instructions: string[];
  reward: number;
  estimatedMinutes: number;
  difficulty: TaskDifficulty;
  startDate: string;
  endDate: string;
  maxCompletions: number;
  completionCount: number;
  assignedCount: number;
  requiredEvidence: string;
  status: TaskStatus;
  createdAt: string;
  reservedByWorkerId?: string | null;
}

export type AssignmentStatus =
  | 'in_progress'
  | 'pending_review'
  | 'approved'
  | 'rejected'
  | 'changes_requested';

export interface TaskAssignment {
  id: string;
  taskId: string;
  workerId: string;
  claimedAt: string;
  status: AssignmentStatus;
  reservedUntil: string;
}

export interface SubmissionHistoryItem {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  note?: string;
}

export type SubmissionStatus =
  | 'pending_review'
  | 'approved'
  | 'rejected'
  | 'changes_requested';

export interface Submission {
  id: string;
  assignmentId: string;
  taskId: string;
  taskTitle: string;
  workerId: string;
  workerName: string;
  reward: number;
  submittedAt: string;
  completionNotes: string;
  evidenceUrl: string;
  fileName?: string;
  filePreviewUrl?: string;
  fileType?: string;
  status: SubmissionStatus;
  adminFeedback?: string;
  reviewedAt?: string;
  history: SubmissionHistoryItem[];
}

export type TransactionType = 'task_reward' | 'withdrawal' | 'adjustment';
export type TransactionStatus = 'completed' | 'pending' | 'rejected';

export interface Transaction {
  id: string;
  workerId: string;
  type: TransactionType;
  description: string;
  amount: number;
  status: TransactionStatus;
  date: string;
  referenceId: string;
}

export type WithdrawalStatus = 'pending' | 'approved' | 'rejected';

export interface WithdrawalRequest {
  id: string;
  workerId: string;
  workerName: string;
  workerEmail: string;
  amount: number;
  method: WithdrawalMethod;
  accountDetails: string;
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt?: string;
  rejectionReason?: string;
}

export interface Notification {
  id: string;
  roleTarget: UserRole;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  linkTo: string;
}

export interface DailyMetricPoint {
  date: string;
  completions: number;
  earnings: number;
  activeWorkers: number;
  approved: number;
  rejected: number;
}
