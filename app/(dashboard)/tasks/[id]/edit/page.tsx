"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { taskService } from "../../../../../services/task.service";
import { TaskForm } from "../../../../../components/TaskForm";
import { Task, TaskCreateData } from "../../../../../types/task";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EditTaskPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (data: TaskCreateData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await taskService.updateTask(id, data);
      router.push("/tasks");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.detail || "Failed to update task");
      } else {
        setError("Failed to update task");
      }
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (error && !task) return <div className="text-red-500">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/tasks" className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-semibold">Edit Task</h1>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4 dark:bg-red-900/50 max-w-2xl">
          <p className="text-sm text-red-700 dark:text-red-200">{error}</p>
        </div>
      )}

      {task && <TaskForm initialData={task} onSubmit={handleSubmit} isSubmitting={isSubmitting} />}
    </div>
  );
}
