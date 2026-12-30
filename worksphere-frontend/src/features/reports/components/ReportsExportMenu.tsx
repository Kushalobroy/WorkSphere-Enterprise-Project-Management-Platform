
import { Download, FileSpreadsheet } from "lucide-react";
import type { ReportsData } from "../types/report.types";

interface ReportsExportMenuProps {
  data: ReportsData;
}

const escapeCsvValue = (value: string | number) => {
  const text = String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

export default function ReportsExportMenu({
  data,
}: ReportsExportMenuProps) {
  const exportCsv = () => {
    const rows: (string | number)[][] = [
      ["Project Performance Report"],
      ["Generated At", new Date().toLocaleString()],
      [],
      [
        "Project ID",
        "Project Name",
        "Owner",
        "Status",
        "Progress (%)",
        "Total Tasks",
        "Completed Tasks",
        "Due Date",
      ],
      ...data.projectPerformance.map((project) => [
        project.projectId,
        project.projectName,
        project.owner,
        project.status,
        project.progress,
        project.totalTasks,
        project.completedTasks,
        project.dueDate,
      ]),
      [],
      ["Task Distribution"],
      ["Status", "Count"],
      ...data.taskDistribution.map((item) => [
        item.status,
        item.count,
      ]),
      [],
      ["Team Productivity"],
      ["Member", "Completed Tasks", "Assigned Tasks", "Productivity (%)"],
      ...data.teamProductivity.map((member) => [
        member.memberName,
        member.completedTasks,
        member.assignedTasks,
        member.productivity,
      ]),
    ];

    const csvContent = rows
      .map((row) => row.map(escapeCsvValue).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `worksphere-report-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={exportCsv}
      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <FileSpreadsheet size={17} />
      Export CSV
      <Download size={15} />
    </button>
  );
}
