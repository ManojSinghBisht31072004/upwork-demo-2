import { TaskCategory, TaskDifficulty, WithdrawalMethod } from './types';

export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || 'TaskFlow',
  tagline: import.meta.env.VITE_APP_TAGLINE || 'Complete tasks. Earn rewards. Grow together.',
  demoLabel: 'DEMO ENVIRONMENT',
  storageKey: 'taskflow_mvp_state_v1',
};

export const TASK_CATEGORIES: TaskCategory[] = [
  'Website Testing',
  'Data Collection',
  'Content Research',
  'Surveys',
  'App Testing',
  'Other Legitimate Online Tasks',
];

export const TASK_DIFFICULTIES: TaskDifficulty[] = ['Easy', 'Medium', 'Hard'];

export const PAYMENT_METHODS: WithdrawalMethod[] = ['PayPal', 'Bank Transfer', 'Other'];
