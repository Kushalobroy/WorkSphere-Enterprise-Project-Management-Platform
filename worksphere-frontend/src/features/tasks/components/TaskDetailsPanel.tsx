
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  CalendarDays,
  UserRound,
  FolderKanban,
  MessageSquare,
  Clock3,
  Pencil,
  Trash2,
  Send,
} from "lucide-react";

import type { Task } from "../types/task.types";
import TaskPriorityBadge from "./TaskPriorityBadge";
import TaskStatusBadge from "./TaskStatusBadge";

interface TaskDetailsPanelProps {
  task: Task;
  currentUser: string;
  onClose: () => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onAddComment: (taskId: string, message: string) => void;
}

function formatDate(date: string) {
  if (!date) return "Not set";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(date: string) {
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TaskDetailsPanel({
  task,
  currentUser,
  onClose,
  onEdit,
  onDelete,
  onAddComment,
}: TaskDetailsPanelProps) {
  const [comment, setComment] = useState("");

  function submitComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = comment.trim();
    if (!message) return;

    onAddComment(task.id, message);
    setComment("");
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40">
      <button
        type="button"
        aria-label="Close task details"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-details-title"
        className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-medium text-slate-400">{task.id}</p>
            <h2
              id="task-details-title"
              className="mt-1 text-lg font-bold text-slate-800"
            >
              Task Details
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
                type="button"
                onClick={() => onEdit(task)}
                title="Edit task"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
            >
                <Pencil size={18} />
            </button>

            <button
                type="button"
                onClick={() => onDelete(task)}
                title="Delete task"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
                <Trash2 size={18} />
            </button>

            <Link
                to={`/tasks/${task.id}`}
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
                Open Full Page
            </Link>

            <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
            >
                <X size={20} />
            </button>
            </div>
        </header>

        <div className="flex-1 space-y-7 overflow-y-auto p-5 sm:p-7">
          <section>
            <div className="flex flex-wrap items-center gap-3">
              <TaskStatusBadge status={task.status} />
              <TaskPriorityBadge priority={task.priority} />
            </div>

            <h1 className="mt-4 text-2xl font-bold text-slate-800">
              {task.title}
            </h1>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-500">
              {task.description}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <UserRound size={18} className="mt-0.5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400">Assignee</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {task.assignee}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FolderKanban size={18} className="mt-0.5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400">Project</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {task.projectName}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CalendarDays size={18} className="mt-0.5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400">Due Date</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {formatDate(task.dueDate)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock3 size={18} className="mt-0.5 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400">Created</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {formatDate(task.createdAt)}
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-800">Tags</h3>

            <div className="mt-3 flex flex-wrap gap-2">
              {task.tags.length ? (
                task.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400">No tags added.</p>
              )}
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center gap-2">
              <MessageSquare size={18} className="text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-800">
                Comments ({task.comments.length})
              </h3>
            </div>

            <form onSubmit={submitComment} className="flex gap-2">
              <input
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Write a comment..."
                className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
              />

              <button
                type="submit"
                disabled={!comment.trim()}
                className="rounded-lg bg-indigo-600 px-3 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send comment"
              >
                <Send size={17} />
              </button>
            </form>

            <div className="mt-4 space-y-4">
              {task.comments.length === 0 ? (
                <p className="py-4 text-center text-sm text-slate-400">
                  No comments yet. Start the conversation.
                </p>
              ) : (
                task.comments.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                      {item.author.slice(0, 2).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1 rounded-xl bg-slate-50 p-3">
                      <div className="flex flex-wrap justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-700">
                          {item.author}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {formatDateTime(item.createdAt)}
                        </p>
                      </div>

                      <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
                        {item.message}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="pb-4">
            <h3 className="mb-4 text-sm font-bold text-slate-800">
              Activity History
            </h3>

            <div className="space-y-4">
              {task.activities.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No activity recorded yet.
                </p>
              ) : (
                [...task.activities].reverse().map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <div className="mt-1 size-2 shrink-0 rounded-full bg-indigo-500" />

                    <div>
                      <p className="text-sm text-slate-700">
                        <strong>{activity.actor}</strong>{" "}
                        {activity.message}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatDateTime(activity.createdAt)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}