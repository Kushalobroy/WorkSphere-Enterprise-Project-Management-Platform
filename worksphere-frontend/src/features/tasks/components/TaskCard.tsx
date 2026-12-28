
import { CalendarDays, MessageSquare, Paperclip } from "lucide-react";
import type { Task } from "../types/task.types";
import TaskPriorityBadge from "./TaskPriorityBadge";

interface TaskCardProps {
  task: Task;
  onClick: (task: Task) => void;
  onDragStart: (task: Task) => void;
}

export default function TaskCard({
  task,
  onClick,
  onDragStart,
}: TaskCardProps) {
  const dueDate = new Date(`${task.dueDate}T00:00:00`);
  const isOverdue =
    dueDate.getTime() < new Date(new Date().toDateString()).getTime() &&
    task.status !== "DONE";

  return (
    <article
      draggable
      onDragStart={() => onDragStart(task)}
      onClick={() => onClick(task)}
      className="group cursor-grab rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-slate-400">
          {task.id}
        </span>
        <TaskPriorityBadge priority={task.priority} />
      </div>

      <h3 className="mt-3 text-sm font-semibold leading-5 text-slate-800 group-hover:text-indigo-600">
        {task.title}
      </h3>

      <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
        {task.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {task.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
            {task.assigneeInitials}
          </div>
          <span className="text-xs font-medium text-slate-600">
            {task.assignee}
          </span>
        </div>

        <span
          className={`flex items-center gap-1 text-xs ${
            isOverdue ? "font-semibold text-red-600" : "text-slate-400"
          }`}
        >
          <CalendarDays size={13} />
          {dueDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
          })}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <MessageSquare size={13} /> 0
        </span>
        <span className="flex items-center gap-1">
          <Paperclip size={13} /> 0
        </span>
        <span className="ml-auto truncate">{task.projectName}</span>
      </div>
    </article>
  );
}
