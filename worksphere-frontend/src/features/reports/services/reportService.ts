
import { mockReports } from "../data/mockReports";
import type {
  ReportFilters,
  ReportsData,
} from "../types/report.types";

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const reportService = {
  async getReports(filters: ReportFilters): Promise<ReportsData> {
    await delay(300);

    let projects = [...mockReports.projectPerformance];

    if (filters.projectId !== "ALL") {
      projects = projects.filter(
        (project) => project.projectId === filters.projectId
      );
    }

    const selectedProjectIds = new Set(
      projects.map((project) => project.projectId)
    );

    const projectProgress = mockReports.projectProgress.filter(
      (project) => selectedProjectIds.has(project.projectId)
    );

    return {
      ...mockReports,
      projectPerformance: projects,
      projectProgress,
    };
  },
};
