export const ALL_TASK_STATUSES = ['todo', 'inprogress', 'done'] as const;
export type TaskStatus = (typeof ALL_TASK_STATUSES)[number];

export const ALL_TASK_PRIORITIES = ['low', 'medium', 'high'];
export type TaskPriority = (typeof ALL_TASK_PRIORITIES)[number];

export interface Task {
  id: number;
  name: string;
  description: string;
  dueBy: string;
  status: TaskStatus; //'todo' | 'inprogress' | 'done';
  priority: TaskPriority;
}
