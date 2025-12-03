export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  // When task was created
  createdAt: string;
  // Deadline / due date (ISO string). Can be empty.
  deadline?: string;
  priority: Priority;
  completed: boolean;
}

export interface User {
  email: string;
}
