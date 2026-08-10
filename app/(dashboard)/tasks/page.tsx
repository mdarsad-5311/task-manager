"use client";

import { useState, useEffect } from "react";
import { Task } from "../../../types/task";
import { taskService } from "../../../services/task.service";
import { TaskCard } from "../../../components/TaskCard";
import { LoadingSpinner } from "../../../components/LoadingSpinner";
import Link from "next/link";
import { PlusCircle, Search } from "lucide-react";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  
  useEffect(() => {
    let ignore = false;
    const loadTasks = async () => {
      setIsLoading(true);
      try {
        const data = await taskService.getTasks({
          search: searchTerm || undefined,
          status: statusFilter || undefined,
          priority: priorityFilter || undefined,
        });
        if (!ignore) {
          setTasks(data);
        }
      } catch (error) {
        console.error("Failed to fetch tasks", error);
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadTasks();
    return () => {
      ignore = true;
    };
  }, [searchTerm, statusFilter, priorityFilter]);

  const handleComplete = async (id: number) => {
    try {
      await taskService.completeTask(id);
      setTasks(tasks.map(t => t.id === id ? { ...t, status: 'completed' } : t));
    } catch (error) {
      console.error("Failed to complete task", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await taskService.deleteTask(id);
        setTasks(tasks.filter(t => t.id !== id));
      } catch (error) {
        console.error("Failed to delete task", error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Tasks</h1>
        <Link
          href="/tasks/new"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-500/25 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-500/35 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-[0.99] transition-all duration-200"
        >
          <PlusCircle size={18} />
          Create Task
        </Link>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-md border border-zinc-300 pl-10 pr-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : tasks.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 py-16 dark:border-zinc-700">
          <p className="text-zinc-500 dark:text-zinc-400">No tasks found matching your criteria.</p>
          <button 
            onClick={() => {setSearchTerm(''); setStatusFilter(''); setPriorityFilter('');}} 
            className="mt-4 inline-flex items-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:from-blue-500 hover:to-indigo-500 hover:shadow transition-all duration-200 cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
