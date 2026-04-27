import type { Todo } from '../types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onAddFirst: () => void;
}

export default function TodoList({ todos, onToggle, onEdit, onDelete, onAddFirst }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="mt-8 text-center py-16 px-4">
        <div className="text-6xl mb-4 select-none">📋</div>
        <p className="text-gray-500 dark:text-gray-400 font-medium">タスクがありません</p>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-1 mb-6">
          タスクを追加して管理を始めましょう
        </p>
        <button
          onClick={onAddFirst}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium text-sm"
        >
          <span>+</span>
          <span>最初のタスクを追加</span>
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-2">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
