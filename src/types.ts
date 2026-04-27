export type Priority = 'high' | 'medium' | 'low' | 'none';
export type FilterStatus = 'all' | 'active' | 'completed';
export type SortBy = 'createdAt' | 'dueDate' | 'priority' | 'title';

export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  tags: string[];
  dueDate: string;
  createdAt: string;
  completedAt: string;
}

export interface Filters {
  status: FilterStatus;
  priority: Priority | 'all';
  searchQuery: string;
  sortBy: SortBy;
  sortOrder: 'asc' | 'desc';
}

export interface Stats {
  total: number;
  active: number;
  completed: number;
  overdue: number;
  dueToday: number;
}
