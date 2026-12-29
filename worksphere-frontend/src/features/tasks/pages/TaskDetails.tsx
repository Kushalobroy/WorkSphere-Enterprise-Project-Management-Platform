
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import useTasks from "../hooks/useTasks";
import useAuth from "../../auth/hooks/useAuth";

import TaskDetailsPanel from "../components/TaskDetailsPanel";
import TaskFormModal from "../components/TaskFormModal";
import DeleteTaskModal from "../components/DeleteTaskModal";

import type {
  Task,
  CreateTaskInput,
} from "../types/task.types";

export default function TaskDetails() {
  const { taskId } = useParams<{ taskId: string }>();
  const { user } = useAuth();

  const {
    tasks,
    isLoading,
    updateTask,
    deleteTask,
    addComment,
  } = useTasks(user?.name ?? "Kushal");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  // Derive selected task directly from tasks.
  const selectedTask = tasks.find(
    (task) => task.id === taskId
  ) ?? null;

  function handleUpdate(data: CreateTaskInput) {
    if (!selectedTask) return;

    updateTask(selectedTask.id, data);
    setIsFormOpen(false);
  }

  function handleDelete() {
    if (!taskToDelete) return;

    deleteTask(taskToDelete.id);
    setTaskToDelete(null);
  }

  if (isLoading) {
    return (
      <div className="rounded-xl bg-white p-10 text-center text-slate-500">
        Loading task...
      </div>
    );
  }

  if (!selectedTask) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <h1 className="text-xl font-bold text-slate-800">
          Task not found
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          This task may have been deleted or the link is invalid.
        </p>

        <Link
          to="/tasks"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to tasks
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Link
        to="/tasks"
        className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
      >
        <ArrowLeft size={16} />
        Back to Task Board
      </Link>

      <TaskDetailsPanel
        task={selectedTask}
        currentUser={user?.name ?? "Kushal"}
        onClose={() => window.history.back()}
        onEdit={() => setIsFormOpen(true)}
        onDelete={setTaskToDelete}
        onAddComment={addComment}
      />

      <TaskFormModal
        isOpen={isFormOpen}
        task={selectedTask}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleUpdate}
      />

      <DeleteTaskModal
        task={taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
