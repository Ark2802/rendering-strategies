"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function TodosCSR() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [renderTime, setRenderTime] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    setRenderTime(new Date().toLocaleString());

    // fetch todos data
    const fetchTodos = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setTodos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-block bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors mb-4"
        >
          ← Back to Home
        </Link>

        <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-lg">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">
            Client-Side Rendering
          </h1>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Data fetches after the page loads in the browser.
          </p>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border">
            <p className="font-semibold">Client Render Time:</p>
            <p className="text-blue-600 font-mono">{renderTime}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">Todos</h2>

        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2">Loading...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">Error: {error}</p>
          </div>
        )}

        {!loading && !error && todos.length > 0 && (
          <ul className="space-y-4">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-sm font-medium">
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
          <li>• Shows loading spinner while fetching</li>
          <li>• Timestamp updates on every refresh</li>
          <li>• Good for dashboards and interactive apps</li>
          <li>• Not great for SEO since content loads after JS</li>
        </ul>
      </div>
    </div>
  );
}
