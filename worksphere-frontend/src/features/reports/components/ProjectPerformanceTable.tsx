
import { CalendarDays, CheckCircle2, CircleDot } from "lucide-react";
import type { ProjectPerformance } from "../types/report.types";

interface ProjectPerformanceTableProps {
  data: ProjectPerformance[];
}

const statusStyles: Record<string, string> = {
  IN_PROGRESS: "bg-blue-50 text-blue-700",
  PLANNING: "bg-purple-50 text-purple-700",
  COMPLETED: "bg-emerald-50 text-emerald-700",
  ON_HOLD: "bg-amber-50 text-amber-700",
};

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function ProjectPerformanceTable({
  data,
}: ProjectPerformanceTableProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Project Performance
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Progress and delivery overview across projects
          </p>
        </div>

        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
          {data.length} Projects
        </span>
      </div>

      {data.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <CircleDot className="mx-auto mb-3 text-slate-400" size={28} />
          <p className="font-medium text-slate-700">No projects found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try changing your report filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Project</th>
                <th className="px-5 py-3 font-semibold">Owner</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Progress</th>
                <th className="px-5 py-3 font-semibold">Tasks</th>
                <th className="px-5 py-3 font-semibold">Due Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {data.map((project) => (
                <tr
                  key={project.projectId}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="font-medium text-slate-900">
                      {project.projectName}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {project.projectId}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {project.owner}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[project.status] ??
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {project.status.replaceAll("_", " ")}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(0, project.progress)
                            )}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {project.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-slate-600">
                      <CheckCircle2 size={15} className="text-emerald-500" />
                      {project.completedTasks}/{project.totalTasks}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 whitespace-nowrap text-sm text-slate-600">
                      <CalendarDays size={14} className="text-slate-400" />
                      {formatDate(project.dueDate)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
