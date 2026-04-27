import { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Todo, Filters, Priority, Stats } from '../types';

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2, none: 3 };

const DEFAULT_FILTERS: Filters = {
  status: 'all',
  priority: 'all',
  searchQuery: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos-v1', []);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('darkMode', false);

  const addTodo = useCallback(
    (data: Omit<Todo, 'id' | 'completed' | 'createdAt' | 'completedAt'>) => {
      const newTodo: Todo = {
        ...data,
        id: crypto.randomUUID(),
        completed: false,
        createdAt: new Date().toISOString(),
        completedAt: '',
      };
      setTodos(prev => [newTodo, ...prev]);
    },
    [setTodos],
  );

  const updateTodo = useCallback(
    (id: string, data: Partial<Omit<Todo, 'id' | 'createdAt'>>) => {
      setTodos(prev => prev.map(t => (t.id === id ? { ...t, ...data } : t)));
    },
    [setTodos],
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos(prev => prev.filter(t => t.id !== id));
    },
    [setTodos],
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos(prev =>
        prev.map(t => {
          if (t.id !== id) return t;
          const completed = !t.completed;
          return { ...t, completed, completedAt: completed ? new Date().toISOString() : '' };
        }),
      );
    },
    [setTodos],
  );

  const filteredTodos = useMemo(() => {
    let result = [...todos];

    if (filters.status === 'active') result = result.filter(t => !t.completed);
    else if (filters.status === 'completed') result = result.filter(t => t.completed);

    if (filters.priority !== 'all') result = result.filter(t => t.priority === filters.priority);

    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        t =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some(tag => tag.toLowerCase().includes(q)),
      );
    }

    result.sort((a, b) => {
      let cmp = 0;
      switch (filters.sortBy) {
        case 'createdAt':
          cmp = a.createdAt.localeCompare(b.createdAt);
          break;
        case 'dueDate': {
          const da = a.dueDate || '9999-99-99';
          const db = b.dueDate || '9999-99-99';
          cmp = da.localeCompare(db);
          break;
        }
        case 'priority':
          cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
          break;
        case 'title':
          cmp = a.title.localeCompare(b.title, 'ja');
          break;
      }
      return filters.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [todos, filters]);

  const stats = useMemo<Stats>(() => {
    const today = new Date().toISOString().slice(0, 10);
    return {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      active: todos.filter(t => !t.completed).length,
      dueToday: todos.filter(t => !t.completed && t.dueDate === today).length,
      overdue: todos.filter(t => !t.completed && t.dueDate !== '' && t.dueDate < today).length,
    };
  }, [todos]);

  return {
    todos: filteredTodos,
    stats,
    filters,
    setFilters,
    darkMode,
    setDarkMode,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
  };
}
