import { useMemo, useRef } from 'react'
import React from 'react';
import { usePresistTasks } from './hooks/usePresistTasks';

function App() {
  const [tasks, setTasks] = usePresistTasks();
  const remainingTasks = useMemo(() => tasks.filter((task) => !task.completed).length, [tasks]);
  const handleAddTask = () => {
    const text = newTaskRef.current?.value;
    if (!text || !text.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), completed: false, text: text.trim() }]);
    if (newTaskRef.current) {
      newTaskRef.current.value = '';
    }
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };
  const handlTaskCompletion = (id: number) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }
  const newTaskRef = useRef<HTMLInputElement>(null);
  const handlTaskDeletion = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }
  const totalTasks = tasks.length;
  const completedTasks = totalTasks - remainingTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center py-12 px-4 relative overflow-hidden font-sans">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-violet-600/10 rounded-full filter blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 bg-indigo-600/10 rounded-full filter blur-3xl -z-10 pointer-events-none" />
      
      {/* Glassmorphism Card Container */}
      <div className="relative w-full max-w-md bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/50 flex flex-col gap-6 overflow-hidden">
        
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
              Tasks
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">Stay focused & organized</p>
          </div>
          {totalTasks > 0 && (
            <span className="text-xs font-semibold text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full border border-violet-500/20">
              {remainingTasks} remaining
            </span>
          )}
        </div>

        {/* Input / Form Section */}
        <div className="flex gap-2">
          <input
            ref={newTaskRef}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-slate-950/60 border border-slate-850 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/80 transition-all duration-300 rounded-xl px-4 py-3 text-sm"
            type="text"
            placeholder="Add a new task..."
          />
          <button 
            onClick={handleAddTask} 
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-4.5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-600/15 hover:shadow-indigo-600/25 active:scale-95 flex items-center justify-center"
            aria-label="Add task"
          >
            <svg className="w-5 h-5 stroke-current stroke-[2.5]" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>

        {/* Task List Section */}
        {totalTasks === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 px-4 border border-dashed border-slate-800/60 rounded-2xl bg-slate-950/15">
            <div className="w-10 h-10 rounded-full bg-slate-950/80 flex items-center justify-center text-slate-500 mb-3 border border-slate-850">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <p className="text-xs font-semibold text-slate-400">All caught up!</p>
            <p className="text-[11px] text-slate-500 mt-0.5">No pending tasks for today.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {tasks.map((task) => (
              <div 
                key={task.id}
                className="group bg-slate-950/30 hover:bg-slate-950/60 border border-slate-850/60 hover:border-slate-800/80 p-3.5 rounded-xl flex items-center justify-between gap-3 transition-all duration-350"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <button 
                    type="button"
                    onClick={() => handlTaskCompletion(task.id)}
                    className={`w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-200 flex-shrink-0 ${
                      task.completed 
                        ? 'bg-gradient-to-r from-violet-500 to-indigo-500 border-transparent text-white shadow-sm shadow-violet-500/20' 
                        : 'border-slate-700 hover:border-violet-500 text-transparent bg-slate-950/50'
                    }`}
                  >
                    <svg className="w-3 h-3 stroke-current stroke-[3]" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </button>
                  <span 
                    onClick={() => handlTaskCompletion(task.id)}
                    className={`text-sm font-medium transition-all duration-300 cursor-pointer select-none truncate ${
                      task.completed 
                        ? 'text-slate-500 line-through decoration-slate-700/60' 
                        : 'text-slate-300 group-hover:text-slate-100'
                    }`}
                  >
                    {task.text}
                  </span>
                </div>
                <button 
                  onClick={() => handlTaskDeletion(task.id)} 
                  className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100 flex-shrink-0"
                  aria-label="Delete task"
                >
                  <svg className="w-4 h-4 stroke-current stroke-2" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Progress / Footer Section */}
        {totalTasks > 0 && (
          <div className="pt-4 border-t border-slate-800/60 flex flex-col gap-2 mt-1">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
              <span>Task Progress</span>
              <span className="text-violet-400">{completionRate}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800/60 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500 ease-out rounded-full" 
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
