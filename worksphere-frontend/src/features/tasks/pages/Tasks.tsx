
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

import type {
  Task,
  TaskPriority,
  TaskStatus,
} from "../types/task.types";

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
  const {
    tasks,
    isLoading,
    updateTaskStatus,
  } = useTasks();

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState<TaskPriority | "ALL">("ALL");
  const [status, setStatus] = useState<TaskStatus | "ALL">("ALL");

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(searchText) ||
        task.id.toLowerCase().includes(searchText) ||
        task.projectName.toLowerCase().includes(searchText) ||
        task.assignee.toLowerCase().includes(searchText);

      const matchesPriority =
        priority === "ALL" || task.priority === priority;

      const matchesStatus =
        status === "ALL" || task.status === status;

      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, search, priority, status]);

  const todoCount = tasks.filter((task) => task.status === "TODO").length;
  const inProgressCount = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;
  const reviewCount = tasks.filter(
    (task) => task.status === "IN_REVIEW"
  ).length;
  const completedCount = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  function handleAddTask(columnStatus: TaskStatus) {
    // Task creation modal will be connected in the next UI step.
    setSelectedTask({
      id: "",
      title: "",
      description: "",
      status: columnStatus,
      priority: "MEDIUM",
      projectId: "",
      projectName: "",
      assignee: "",
      assigneeInitials: "",
      dueDate: "",
      createdAt: "",
      tags: [],
    });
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
          onClick={() => handleAddTask("TODO")}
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
          title="In Progress"
          value={inProgressCount}
          icon={Clock3}
          iconColor="text-blue-600"
        />
        <StatCard
          title="In Review"
          value={reviewCount}
          icon={Eye}
          iconColor="text-amber-600"
        />
        <StatCard
          title="Completed"
          value={completedCount}
          icon={CheckCircle2}
          iconColor="text-emerald-600"
        />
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
      ) : (
        <TaskBoard
          tasks={filteredTasks}
          onTaskClick={setSelectedTask}
          onStatusChange={updateTaskStatus}
          onAddTask={handleAddTask}
        />
      )}

      {selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                {selectedTask.id ? "Task Preview" : "Task creation"}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                Close
              </button>
            </div>

            {selectedTask.id ? (
              <div className="mt-5 space-y-3">
                <p className="font-semibold text-slate-800">
                  {selectedTask.title}
                </p>
                <p className="text-sm text-slate-500">
                  {selectedTask.description}
                </p>
                <p className="text-sm text-slate-500">
                  Project: {selectedTask.projectName}
                </p>
                <p className="text-sm text-slate-500">
                  Assigned to: {selectedTask.assignee}
                </p>
                <p className="text-sm text-slate-500">
                  Status: {selectedTask.status.replace("_", " ")}
                </p>
              </div>
            ) : (
              <p className="mt-5 text-sm text-slate-500">
                The task creation form is the next part of this module.
                Your selected column is{" "}
                <strong>{selectedTask.status.replace("_", " ")}</strong>.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
