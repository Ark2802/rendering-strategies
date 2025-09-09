import Link from "next/link";

async function fetchTodos() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5",
    {
      next: { revalidate: 10 }, // refresh every 10 seconds
    }
  );

  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default async function TodosISR() {
  const generationTime = new Date().toLocaleString();

  let todos = [];
  let error = null;

  try {
    todos = await fetchTodos();
  } catch (err) {
    error = err.message;
  }

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-block bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors mb-4"
        >
          ← Back to Home
        </Link>

        <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-500 p-6 rounded-lg">
          <h1 className="text-3xl font-bold text-orange-600 mb-2">
            Incremental Static Regeneration
          </h1>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Static pages that refresh periodically in the background.
          </p>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border">
            <p className="font-semibold">Page Generation Time:</p>
            <p className="text-orange-600 font-mono">{generationTime}</p>
            <p className="text-sm text-gray-500 mt-1">
              Updates every <span className="font-semibold">10 seconds</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Wait 10+ seconds then refresh to see it update
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">Todos</h2>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">Error: {error}</p>
          </div>
        )}

        {!error && todos.length > 0 && (
          <ul className="space-y-4">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <span className="bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200 px-2 py-1 rounded text-sm font-medium">
                    #{todo.id}
                  </span>
                  <div className="flex-1">
                    <p
                      className={`font-medium ${
                        todo.completed ? "line-through text-gray-500" : ""
                      }`}
                    >
                      {todo.title}
                    </p>
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${
                        todo.completed
                          ? "bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200"
                          : "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200"
                      }`}
                    >
                      {todo.completed ? "Completed" : "Pending"}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8 bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-3">Notes:</h3>
        <ul className="space-y-2 text-gray-600 dark:text-gray-400">
          <li>• Fast like SSG but data stays fresh</li>
          <li>• Updates in background every 10 seconds</li>
          <li>• Perfect for e-commerce, news sites</li>
          <li>• Users might see old content briefly</li>
        </ul>
      </div>
    </div>
  );
}

// ISR revalidation setting
export const revalidate = 10;
