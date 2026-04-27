import { useState } from 'react';
import { useTodos } from './hooks/useTodos';
import Header from './components/Header';
import StatsBar from './components/Stats';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import TodoFormModal from './components/TodoFormModal';
import type { Todo } from './types';

export default function App() {
  const { todos, stats, filters, setFilters, darkMode, setDarkMode, addTodo, updateTodo, deleteTodo, toggleTodo } =
    useTodos();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const openAdd = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const openEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  const handleSubmit = (data: Omit<Todo, 'id' | 'completed' | 'createdAt' | 'completedAt'>) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, data);
    } else {
      addTodo(data);
    }
    closeModal();
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-2xl mx-auto px-4 py-10">
          <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />

          <StatsBar stats={stats} />

          <div className="flex gap-3 mt-6">
            <SearchBar
              value={filters.searchQuery}
              onChange={q => setFilters(f => ({ ...f, searchQuery: q }))}
            />
            <button
              onClick={openAdd}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors font-medium whitespace-nowrap shadow-sm shadow-indigo-200 dark:shadow-none"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              タスクを追加
            </button>
          </div>

          <FilterBar filters={filters} setFilters={setFilters} />

          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onEdit={openEdit}
            onDelete={deleteTodo}
            onAddFirst={openAdd}
          />
        </div>

        {isModalOpen && (
          <TodoFormModal todo={editingTodo} onSubmit={handleSubmit} onClose={closeModal} />
        )}
      </div>
    </div>
  );
}
