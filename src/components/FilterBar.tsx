import type { Dispatch, SetStateAction } from 'react';
import type { Filters, Priority, FilterStatus, SortBy } from '../types';

interface FilterBarProps {
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
}

const STATUS_TABS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'active', label: '未完了' },
  { value: 'completed', label: '完了' },
];

const PRIORITY_OPTIONS: { value: Priority | 'all'; label: string }[] = [
  { value: 'all', label: 'すべての優先度' },
  { value: 'high', label: '🔴 高' },
  { value: 'medium', label: '🟡 中' },
  { value: 'low', label: '🔵 低' },
  { value: 'none', label: '⚪ なし' },
];

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'createdAt', label: '作成日' },
  { value: 'dueDate', label: '期日' },
  { value: 'priority', label: '優先度' },
  { value: 'title', label: 'タイトル' },
];

export default function FilterBar({ filters, setFilters }: FilterBarProps) {
  const update = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    setFilters(f => ({ ...f, [key]: value }));

  return (
    <div className="mt-4 space-y-3">
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
        {STATUS_TABS.map(tab => (
          <button
            key={tab.value}
            onClick={() => update('status', tab.value)}
            className={`flex-1 py-1.5 text-sm font-medium rounded-lg transition-all ${
              filters.status === tab.value
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 items-center text-sm">
        <select
          value={filters.priority}
          onChange={e => update('priority', e.target.value as Priority | 'all')}
          className="border border-gray-200 dark:border-gray-700 rounded-lg px-2.5 py-1.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        >
          {PRIORITY_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-gray-500 dark:text-gray-400 text-xs">並び替え:</span>
          <select
            value={filters.sortBy}
            onChange={e => update('sortBy', e.target.value as SortBy)}
            className="border border-gray-200 dark:border-gray-700 rounded-lg px-2.5 py-1.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => update('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
            title={filters.sortOrder === 'asc' ? '昇順' : '降順'}
          >
            {filters.sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>
    </div>
  );
}
