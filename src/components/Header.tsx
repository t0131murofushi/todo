interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Header({ darkMode, onToggleDarkMode }: HeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          ✅ TODOアプリ
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">タスクを整理して、一つずつ完了させましょう</p>
      </div>
      <button
        onClick={onToggleDarkMode}
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        title={darkMode ? 'ライトモードに切替' : 'ダークモードに切替'}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    </div>
  );
}
