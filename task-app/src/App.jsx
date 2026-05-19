import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    const trimmed = task.trim();
    if (!trimmed) return;
    setTasks([...tasks, { id: Date.now(), text: trimmed, done: false }]);
    setTask("");
  }

  function toggleDone(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="bg-gray-800 shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">My Task List</h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={task}
            onChange={e => setTask(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTask()}
            placeholder="Enter a task..."
            className="flex-1 bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-400 text-white px-4 py-2 rounded-md transition"
          >
            Add
          </button>
        </div>

        {tasks.length === 0 ? (
          <p className="text-gray-400 text-center">No tasks yet. Add one above.</p>
        ) : (
          <>
            <ul className="space-y-2">
              {tasks.map(t => (
                <li
                  key={t.id}
                  className="flex items-center gap-3 bg-gray-700 px-4 py-2 rounded-md"
                >
                  <button
                    onClick={() => toggleDone(t.id)}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition ${
                      t.done
                        ? "bg-green-500 border-green-500"
                        : "border-gray-400 hover:border-green-400"
                    }`}
                  >
                    {t.done && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>

                  <span className={`flex-1 text-sm ${t.done ? "line-through text-gray-400" : "text-white"}`}>
                    {t.text}
                  </span>

                  <button
                    onClick={() => deleteTask(t.id)}
                    className="text-gray-400 hover:text-red-400 transition flex-shrink-0"
                    aria-label="Delete task"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0a1 1 0 011-1h4a1 1 0 011 1m-7 0h8" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            <p className="text-gray-400 text-xs text-right mt-4">
              {tasks.filter(t => t.done).length} of {tasks.length} completed
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App
