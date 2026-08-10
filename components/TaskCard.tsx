import Link from "next/link";
import { Task } from "../types/task";
import { Calendar, CheckCircle, Clock, Pencil, Trash2 } from "lucide-react";

interface TaskCardProps {
  task: Task;
  onComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TaskCard({ task, onComplete, onDelete }: TaskCardProps) {
  const isCompleted = task.status === 'completed';

  const priorityColors = {
    low: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    medium: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <div className={`relative flex flex-col rounded-xl border p-5 shadow-sm transition-all hover:shadow-md ${isCompleted ? 'bg-zinc-50/50 border-zinc-200 dark:bg-zinc-900/20 dark:border-zinc-800' : 'bg-white border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-1">
          <Link href={`/tasks/${task.id}`} className={`font-semibold hover:underline ${isCompleted ? 'text-zinc-500 line-through dark:text-zinc-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
            {task.title}
          </Link>
          {task.description && (
            <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">{task.description}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
        <span className={`inline-flex items-center rounded-full px-2 py-1 font-medium ${priorityColors[task.priority]}`}>
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
        </span>
        
        {task.due_date && (
          <span className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
            <Calendar size={14} />
            {new Date(task.due_date).toLocaleDateString()}
          </span>
        )}

        <span className={`flex items-center gap-1 ml-auto font-medium ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
          {isCompleted ? <CheckCircle size={14} /> : <Clock size={14} />}
          {isCompleted ? 'Completed' : 'Pending'}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        {!isCompleted && (
          <button 
            onClick={() => onComplete(task.id)}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 py-1.5 px-3 text-sm font-medium text-white shadow-sm hover:from-emerald-600 hover:to-teal-700 hover:shadow transition-all duration-200 active:scale-[0.98] cursor-pointer"
          >
            <CheckCircle size={14} />
            Mark Done
          </button>
        )}
        <Link 
          href={`/tasks/${task.id}/edit`}
          className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-gradient-to-r from-zinc-50 to-zinc-100 py-1.5 px-3 text-sm font-medium text-zinc-700 shadow-sm hover:from-zinc-100 hover:to-zinc-200 dark:border-zinc-700 dark:bg-gradient-to-r dark:from-zinc-800 dark:to-zinc-750 dark:text-zinc-300 dark:hover:from-zinc-700 dark:hover:to-zinc-650 transition-all duration-200 active:scale-[0.98]"
        >
          <Pencil size={14} />
          Edit
        </Link>
        <button 
          onClick={() => onDelete(task.id)}
          className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-transparent bg-gradient-to-r from-rose-500 to-red-600 py-1.5 px-3 text-sm font-medium text-white shadow-sm hover:from-rose-600 hover:to-red-700 hover:shadow transition-all duration-200 active:scale-[0.98] cursor-pointer"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
}
