export default function ErrorBoundary({ error, message }) {
  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
      <div className="flex items-center mb-3">
        <div className="text-red-400 mr-3">⚠️</div>
        <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
          Failed to load todos
        </h3>
      </div>
      <div className="text-sm text-red-700 dark:text-red-300">
        <p>{message || error}</p>
        <p className="mt-2 text-xs opacity-75">
          Try refreshing or check your connection.
        </p>
      </div>
    </div>
  );
}
