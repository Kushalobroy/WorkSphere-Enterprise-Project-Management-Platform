
export type ReportPeriod =
  | "LAST_7_DAYS"
  | "LAST_30_DAYS"
  | "LAST_90_DAYS"
  | "THIS_YEAR";

export interface ReportFilters {
  period: ReportPeriod;
  projectId: string;
}

export interface ReportStats {
  totalProjects: number;
  activeProjects: number;
  completedTasks: number;
  totalTasks: number;
  overdueTasks: number;
  teamMembers: number;
  completionRate: number;
  productivityChange: number;
}

export interface TaskCompletionData {
  date: string;
  completed: number;
  created: number;
}

export interface TaskDistributionData {
  status: string;
  count: number;
  color: string;
}

export interface ProjectProgressData {
  projectId: string;
  projectName: string;
  progress: number;
  status: string;
}

export interface TeamProductivityData {
  memberId: string;
  memberName: string;
  completedTasks: number;
  assignedTasks: number;
  productivity: number;
}

export interface ProjectPerformance {
  projectId: string;
  projectName: string;
  owner: string;
  status: string;
  progress: number;
  totalTasks: number;
  completedTasks: number;
  dueDate: string;
}

export interface ReportsData {
  stats: ReportStats;
  taskCompletion: TaskCompletionData[];
  taskDistribution: TaskDistributionData[];
  projectProgress: ProjectProgressData[];
  teamProductivity: TeamProductivityData[];
  projectPerformance: ProjectPerformance[];
}