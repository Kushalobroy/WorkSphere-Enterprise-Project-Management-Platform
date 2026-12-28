
import { Plus } from "lucide-react";
import type { Task, TaskStatus } from "../types/task.types";
import TaskCard from "./TaskCard";

interface TaskColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onDragStart: (task: Task) => void;
  onDropTask: (status: TaskStatus) => void;
  onAddTask: (status: TaskStatus) => void;
  draggedTaskId: string | null;
}

const columnStyles: Record<TaskStatus, string> = {
  TODO: "bg-slate-400",
  IN_PROGRESS: "bg-blue-500",
  IN_REVIEW: "bg-amber-500",
  DONE: "bg-emerald-500",
};

export default function TaskColumn({
  status,
  title,
  tasks,
  onTaskClick,
  onDragStart,
  onDropTask,
  onAddTask,
  draggedTaskId,
}: TaskColumnProps) {
  return (
    <section
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onDropTask(status);
      }}
      className="flex min-h-[420px] min-w-[270px] flex-1 flex-col rounded-xl bg-slate-100/80 p-3"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`size-2.5 rounded-full ${columnStyles[status]}`}
          />
          <h2 className="text-sm font-bold text-slate-700">{title}</h2>
          <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-500">
            {tasks.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAddTask(status)}
          title={`Add task to ${title}`}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-indigo-600"
        >
          <Plus size={17} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={
              draggedTaskId === task.id ? "opacity-40" : "opacity-100"
            }
          >
            <TaskCard
              task={task}
              onClick={onTaskClick}
              onDragStart={onDragStart}
            />
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-400">
            Drop tasks here
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onAddTask(status)}
        className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 py-2 text-xs font-medium text-slate-500 hover:border-indigo-300 hover:bg-white hover:text-indigo-600"
      >
        <Plus size={15} />
        Add task
      </button>
    </section>
  );
}
