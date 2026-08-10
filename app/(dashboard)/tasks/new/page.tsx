"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { taskService } from "../../../../services/task.service";
import { TaskForm } from "../../../../components/TaskForm";
import { TaskCreateData } from "../../../../types/task";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewTaskPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: TaskCreateData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await taskService.createTask(data);
      router.push("/tasks");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.detail || "Failed to create task");
      } else {
        setError("Failed to create task");
      }
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/tasks" className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-semibold">Create New Task</h1>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4 dark:bg-red-900/50 max-w-2xl">
          <p className="text-sm text-red-700 dark:text-red-200">{error}</p>
        </div>
      )}

      <TaskForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </div>
  );
}
