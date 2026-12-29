
import { useMemo, useState } from "react";
import {
  Plus,
  ListTodo,
  Clock3,
  Eye,
  CheckCircle2,
} from "lucide-react";

import useTasks from "../hooks/useTasks";
import TaskBoard from "../components/TaskBoard";
import TaskFilters from "../components/TaskFilters";
import TaskFormModal from "../components/TaskFormModal";
import TaskDetailsPanel from "../components/TaskDetailsPanel";
import DeleteTaskModal from "../components/DeleteTaskModal";

import type {
  Task,
  TaskPriority,
  TaskStatus,
  CreateTaskInput,
} from "../types/task.types";

import useAuth from "../../auth/hooks/useAuth";

function StatCard({
  title,
  value,
  icon: Icon,
  iconColor,
}: {
  title: string;
  value: number;
  icon: typeof ListTodo;
  iconColor: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <Icon size={20} className={iconColor} />
      </div>

      <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

export default function Tasks() {
  const { user } = useAuth();

  const {
    tasks,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    addComment,
  } = useTasks(user?.name ?? "Kushal");

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState<TaskPriority | "ALL">("ALL");
  const [status, setStatus] = useState<TaskStatus | "ALL">("ALL");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [initialStatus, setInitialStatus] = useState<TaskStatus>("TODO");

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    const searchText = search.toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchText) ||
        task.id.toLowerCase().includes(searchText) ||
        task.projectName.toLowerCase().includes(searchText) ||
        task.assignee.toLowerCase().includes(searchText) ||
        task.tags.some((tag) => tag.toLowerCase().includes(searchText));

      const matchesPriority =
        priority === "ALL" || task.priority === priority;

      const matchesStatus =
        status === "ALL" || task.status === status;

      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, search, priority, status]);

  const todoCount = tasks.filter(
    (task) => task.status === "TODO"
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const reviewCount = tasks.filter(
    (task) => task.status === "IN_REVIEW"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  function openCreateModal(columnStatus: TaskStatus = "TODO") {
    setSelectedTask(null);
    setInitialStatus(columnStatus);
    setIsFormOpen(true);
  }

  function openEditModal(task: Task) {
    setSelectedTask(task);
    setIsFormOpen(true);
  }

  function closeFormModal() {
    setIsFormOpen(false);
    setSelectedTask(null);
  }

  function handleFormSubmit(data: CreateTaskInput) {
    if (selectedTask) {
      updateTask(selectedTask.id, data);
    } else {
      createTask(data);
    }

    closeFormModal();
  }

  function handleDelete() {
    if (!taskToDelete) return;

    deleteTask(taskToDelete.id);

    if (selectedTask?.id === taskToDelete.id) {
      setSelectedTask(null);
    }

    setTaskToDelete(null);
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Task Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize tasks, track progress and collaborate with your team.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openCreateModal()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          icon={ListTodo}
          iconColor="text-indigo-600"
        />

        <StatCard
          title="To Do"
          value={todoCount}
          icon={ListTodo}
          iconColor="text-slate-500"
        />

        <StatCard
          title="In Progress"
          value={inProgressCount}
          icon={Clock3}
          iconColor="text-blue-600"
        />

        <StatCard
          title="Completed"
          value={completedCount}
          icon={CheckCircle2}
          iconColor="text-emerald-600"
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-bold text-slate-800">
          Board Overview
        </h2>
        <p className="text-sm text-slate-500">
          {filteredTasks.length} of {tasks.length} tasks
          {reviewCount > 0 ? ` · ${reviewCount} awaiting review` : ""}
        </p>
      </div>

      <TaskFilters
        search={search}
        priority={priority}
        status={status}
        onSearchChange={setSearch}
        onPriorityChange={setPriority}
        onStatusChange={setStatus}
      />

      {isLoading ? (
        <div className="rounded-xl bg-white p-10 text-center text-slate-500">
          Loading tasks...
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <ListTodo size={36} className="mx-auto text-slate-300" />
          <h3 className="mt-4 font-semibold text-slate-800">
            No tasks found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try changing your filters or create a new task.
          </p>
          <button
            type="button"
            onClick={() => openCreateModal()}
            className="mt-4 text-sm font-semibold text-indigo-600"
          >
            Create a task
          </button>
        </div>
      ) : (
        <TaskBoard
          tasks={filteredTasks}
          onTaskClick={setSelectedTask}
          onStatusChange={updateTaskStatus}
          onAddTask={openCreateModal}
        />
      )}

      <TaskFormModal
        isOpen={isFormOpen}
        task={selectedTask}
        initialStatus={initialStatus}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />

      {selectedTask && !isFormOpen && (
        <TaskDetailsPanel
          task={tasks.find((task) => task.id === selectedTask.id) ?? selectedTask}
          currentUser={user?.name ?? "Kushal"}
          onClose={() => setSelectedTask(null)}
          onEdit={openEditModal}
          onDelete={setTaskToDelete}
          onAddComment={addComment}
        />
      )}

      <DeleteTaskModal
        task={taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}