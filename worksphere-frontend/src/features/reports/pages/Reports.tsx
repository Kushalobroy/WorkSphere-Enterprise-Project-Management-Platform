
import {
  FolderKanban,
  CheckCircle2,
  ListTodo,
  AlertTriangle,
  Users,
  TrendingUp,
  RefreshCw,
} from "lucide-react";
import ReportsExportMenu from "../components/ReportsExportMenu";
import ReportsHeader from "../components/ReportsHeader";
import ReportsFilters from "../components/ReportsFilters";
import ReportStatCard from "../components/ReportStatCard";
import TaskCompletionChart from "../components/TaskCompletionChart";
import ProjectProgressChart from "../components/ProjectProgressChart";
import TaskDistributionChart from "../components/TaskDistributionChart";
import TeamProductivityChart from "../components/TeamProductivityChart";
import ProjectPerformanceTable from "../components/ProjectPerformanceTable";
import { useReports } from "../hooks/useReports";
import { mockReports } from "../data/mockReports";

export default function Reports() {
  const {
    data,
    filters,
    isLoading,
    error,
    updateFilters,
    resetFilters,
    refreshReports,
  } = useReports();

  const reportData = data ?? mockReports;

  const projects = reportData.projectPerformance.map((project) => ({
    id: project.projectId,
    name: project.projectName,
  }));

  const stats = [
    {
      title: "Total Projects",
      value: reportData.stats.totalProjects,
      description: "Projects in workspace",
      icon: FolderKanban,
      iconColor: "text-blue-600",
      iconBackground: "bg-blue-50",
    },
    {
      title: "Active Projects",
      value: reportData.stats.activeProjects,
      description: "Currently running",
      icon: TrendingUp,
      iconColor: "text-indigo-600",
      iconBackground: "bg-indigo-50",
    },
    {
      title: "Completed Tasks",
      value: reportData.stats.completedTasks,
      description: `${reportData.stats.completionRate}% completion rate`,
      icon: CheckCircle2,
      iconColor: "text-emerald-600",
      iconBackground: "bg-emerald-50",
      change: reportData.stats.productivityChange,
      changeLabel: "vs previous period",
    },
    {
      title: "Total Tasks",
      value: reportData.stats.totalTasks,
      description: "Tasks across workspace",
      icon: ListTodo,
      iconColor: "text-purple-600",
      iconBackground: "bg-purple-50",
    },
    {
      title: "Overdue Tasks",
      value: reportData.stats.overdueTasks,
      description: "Require attention",
      icon: AlertTriangle,
      iconColor: "text-amber-600",
      iconBackground: "bg-amber-50",
    },
    {
      title: "Team Members",
      value: reportData.stats.teamMembers,
      description: "Workspace members",
      icon: Users,
      iconColor: "text-cyan-600",
      iconBackground: "bg-cyan-50",
    },
  ];

  if (error && !data) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-semibold text-red-700">
          Unable to load reports
        </h2>
        <p className="mt-1 text-sm text-red-600">{error}</p>
        <button
          onClick={refreshReports}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <ReportsHeader />
        <ReportsExportMenu data={reportData} />
      </div>

      <ReportsFilters
        filters={filters}
        onChange={updateFilters}
        projects={projects}
      />

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
          {error} Showing the last available report data.
        </div>
      )}

      {isLoading && (
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <RefreshCw size={15} className="animate-spin" />
          Updating report data...
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <ReportStatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <TaskCompletionChart data={reportData.taskCompletion} />
        <ProjectProgressChart data={reportData.projectProgress} />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <TaskDistributionChart data={reportData.taskDistribution} />
        <TeamProductivityChart data={reportData.teamProductivity} />
      </div>

      <ProjectPerformanceTable
        data={reportData.projectPerformance}
      />

      {/* Hidden export trigger; ReportsHeader owns the visible button. */}
      <div className="hidden">
        <button
          id="worksphere-export-csv"
          type="button"
          onClick={() => {
            const rows = [
              ["Project ID", "Project Name", "Owner", "Status", "Progress", "Total Tasks", "Completed Tasks", "Due Date"],
              ...reportData.projectPerformance.map((project) => [
                project.projectId,
                project.projectName,
                project.owner,
                project.status,
                String(project.progress),
                String(project.totalTasks),
                String(project.completedTasks),
                project.dueDate,
              ]),
            ];

            const csv = rows
              .map((row) =>
                row
                  .map((value) => `"${String(value).replace(/"/g, '""')}"`)
                  .join(",")
              )
              .join("\r\n");

            const blob = new Blob(["\uFEFF", csv], {
              type: "text/csv;charset=utf-8;",
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "worksphere-project-report.csv";
            link.click();

            URL.revokeObjectURL(url);
          }}
        />
      </div>
    </div>
  );
}
