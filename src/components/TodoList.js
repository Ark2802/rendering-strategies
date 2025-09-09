export default function TodoList({ todos, colorScheme = "blue" }) {
  const colors = {
    blue: "bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200",
    green:
      "bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200",
    purple:
      "bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200",
    orange:
      "bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200",
  };

  return (
    <ul className="space-y-4">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
        >
          <div className="flex items-start space-x-3">
            <span
              className={`${colors[colorScheme]} px-2 py-1 rounded text-sm font-medium`}
            >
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
  );
}
