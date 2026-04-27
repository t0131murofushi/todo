import type { Stats } from '../types';

interface StatsProps {
  stats: Stats;
}

interface StatCardProps {
  label: string;
  value: number;
  colorClass: string;
}

function StatCard({ label, value, colorClass }: StatCardProps) {
  return (
    <div className={`rounded-xl p-3 text-center ${colorClass}`}>
      <div className="text-2xl font-bold leading-none">{value}</div>
      <div className="text-xs font-medium mt-1 opacity-80">{label}</div>
    </div>
  );
}

export default function StatsBar({ stats }: StatsProps) {
  const pct = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2">
        <StatCard
          label="合計"
          value={stats.total}
          colorClass="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300"
        />
        <StatCard
          label="未完了"
          value={stats.active}
          colorClass="bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300"
        />
        <StatCard
          label="完了"
          value={stats.completed}
          colorClass="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300"
        />
        <StatCard
          label="期限切れ"
          value={stats.overdue}
          colorClass={
            stats.overdue > 0
              ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
              : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
          }
        />
      </div>

      {stats.total > 0 && (
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>進捗</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {stats.dueToday > 0 && (
        <div className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 rounded-lg">
          📅 今日期限のタスクが <strong>{stats.dueToday}件</strong> あります
        </div>
      )}
    </div>
  );
}
