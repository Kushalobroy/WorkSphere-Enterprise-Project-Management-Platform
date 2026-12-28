
import { useState } from "react";
import type { Task, TaskStatus } from "../types/task.types";
import TaskColumn from "./TaskColumn";

interface TaskBoardProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onAddTask: (status: TaskStatus) => void;
}

const columns: { status: TaskStatus; title: string }[] = [
  { status: "TODO", title: "To Do" },
  { status: "IN_PROGRESS", title: "In Progress" },
  { status: "IN_REVIEW", title: "In Review" },
  { status: "DONE", title: "Done" },
];

export default function TaskBoard({
  tasks,
  onTaskClick,
  onStatusChange,
  onAddTask,
}: TaskBoardProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  function handleDrop(status: TaskStatus) {
    if (draggedTaskId) {
      onStatusChange(draggedTaskId, status);
    }

    setDraggedTaskId(null);
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex min-w-max items-stretch gap-4 xl:min-w-0">
        {columns.map((column) => (
          <TaskColumn
            key={column.status}
            status={column.status}
            title={column.title}
            tasks={tasks.filter((task) => task.status === column.status)}
            onTaskClick={onTaskClick}
            onDragStart={(task) => setDraggedTaskId(task.id)}
            onDropTask={handleDrop}
            onAddTask={onAddTask}
            draggedTaskId={draggedTaskId}
          />
        ))}
      </div>
    </div>
  );
}
