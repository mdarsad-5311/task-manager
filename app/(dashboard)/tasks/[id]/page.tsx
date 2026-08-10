"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { taskService } from "../../../../services/task.service";
import { Task } from "../../../../types/task";
import { LoadingSpinner } from "../../../../components/LoadingSpinner";
import { ArrowLeft, Calendar, CheckCircle, Clock, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

export default function TaskDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const data = await taskService.getTask(id);
        setTask(data);
      } catch {
        setError("Failed to load task");
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchTask();
  }, [id]);

  const handleComplete = async () => {
    try {
      const updated = await taskService.completeTask(id);
      setTask(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await taskService.deleteTask(id);
        router.push("/tasks");
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (error || !task) return <div className="text-red-500">{error}</div>;

  const priorityColors = {
    low: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    medium: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/tasks" className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-semibold">Task Details</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link 
            href={`/tasks/${task.id}/edit`}
            className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-gradient-to-r from-zinc-50 to-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-sm hover:from-zinc-100 hover:to-zinc-200 dark:border-zinc-700 dark:bg-gradient-to-r dark:from-zinc-800 dark:to-zinc-750 dark:text-zinc-300 dark:hover:from-zinc-700 dark:hover:to-zinc-650 transition-all duration-200"
          >
            <Pencil size={16} /> Edit
          </Link>
          <button 
            onClick={handleDelete}
            className="flex items-center gap-1 rounded-lg border border-transparent bg-gradient-to-r from-rose-500 to-red-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:from-rose-600 hover:to-red-700 hover:shadow transition-all duration-200 cursor-pointer"
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{task.title}</h2>
        
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${priorityColors[task.priority]}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
          </span>
          
          <span className={`flex items-center gap-1.5 text-sm font-medium ${task.status === 'completed' ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
            {task.status === 'completed' ? <CheckCircle size={16} /> : <Clock size={16} />}
            {task.status === 'completed' ? 'Completed' : 'Pending'}
          </span>

          {task.due_date && (
            <span className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              <Calendar size={16} />
              Due: {new Date(task.due_date).toLocaleDateString()}
            </span>
          )}
        </div>

        <div className="mt-8">
          <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">Description</h3>
          <div className="prose prose-zinc dark:prose-invert max-w-none">
            {task.description ? (
              <p className="whitespace-pre-wrap text-zinc-700 dark:text-zinc-300">{task.description}</p>
            ) : (
              <p className="text-zinc-400 italic">No description provided.</p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              <p>Created: {new Date(task.created_at).toLocaleString()}</p>
              <p>Last updated: {new Date(task.updated_at).toLocaleString()}</p>
            </div>
            
            {task.status !== 'completed' && (
              <button
                onClick={handleComplete}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-medium text-white shadow-md hover:from-emerald-600 hover:to-teal-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                <CheckCircle size={18} />
                Mark as Completed
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
