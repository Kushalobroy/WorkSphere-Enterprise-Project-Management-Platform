
import type { ReportsData } from "../types/report.types";

export const mockReports: ReportsData = {
  stats: {
    totalProjects: 5,
    activeProjects: 3,
    completedTasks: 24,
    totalTasks: 40,
    overdueTasks: 3,
    teamMembers: 8,
    completionRate: 60,
    productivityChange: 12.5,
  },

  taskCompletion: [
    { date: "Dec 23", completed: 3, created: 5 },
    { date: "Dec 24", completed: 5, created: 4 },
    { date: "Dec 25", completed: 2, created: 3 },
    { date: "Dec 26", completed: 6, created: 4 },
    { date: "Dec 27", completed: 4, created: 6 },
    { date: "Dec 28", completed: 7, created: 3 },
    { date: "Dec 29", completed: 5, created: 4 },
  ],

  taskDistribution: [
    {
      status: "To Do",
      count: 10,
      color: "#94A3B8",
    },
    {
      status: "In Progress",
      count: 12,
      color: "#3B82F6",
    },
    {
      status: "In Review",
      count: 4,
      color: "#F59E0B",
    },
    {
      status: "Completed",
      count: 24,
      color: "#10B981",
    },
  ],

  projectProgress: [
    {
      projectId: "PRJ-001",
      projectName: "E-Commerce Platform",
      progress: 75,
      status: "IN_PROGRESS",
    },
    {
      projectId: "PRJ-002",
      projectName: "Customer Management",
      progress: 45,
      status: "IN_PROGRESS",
    },
    {
      projectId: "PRJ-003",
      projectName: "Mobile Banking App",
      progress: 10,
      status: "PLANNING",
    },
    {
      projectId: "PRJ-004",
      projectName: "Employee Portal",
      progress: 100,
      status: "COMPLETED",
    },
    {
      projectId: "PRJ-005",
      projectName: "Analytics Dashboard",
      progress: 30,
      status: "ON_HOLD",
    },
  ],

  teamProductivity: [
    {
      memberId: "USR-001",
      memberName: "Kushal",
      completedTasks: 12,
      assignedTasks: 16,
      productivity: 75,
    },
    {
      memberId: "USR-002",
      memberName: "Rahul",
      completedTasks: 10,
      assignedTasks: 14,
      productivity: 71,
    },
    {
      memberId: "USR-003",
      memberName: "Priya",
      completedTasks: 8,
      assignedTasks: 12,
      productivity: 67,
    },
    {
      memberId: "USR-004",
      memberName: "Amit",
      completedTasks: 9,
      assignedTasks: 11,
      productivity: 82,
    },
    {
      memberId: "USR-005",
      memberName: "Sarah",
      completedTasks: 6,
      assignedTasks: 10,
      productivity: 60,
    },
  ],

  projectPerformance: [
    {
      projectId: "PRJ-001",
      projectName: "E-Commerce Platform",
      owner: "Kushal",
      status: "IN_PROGRESS",
      progress: 75,
      totalTasks: 16,
      completedTasks: 12,
      dueDate: "2027-01-15",
    },
    {
      projectId: "PRJ-002",
      projectName: "Customer Management",
      owner: "Rahul",
      status: "IN_PROGRESS",
      progress: 45,
      totalTasks: 11,
      completedTasks: 5,
      dueDate: "2027-02-10",
    },
    {
      projectId: "PRJ-003",
      projectName: "Mobile Banking App",
      owner: "Priya",
      status: "PLANNING",
      progress: 10,
      totalTasks: 10,
      completedTasks: 1,
      dueDate: "2027-04-20",
    },
    {
      projectId: "PRJ-004",
      projectName: "Employee Portal",
      owner: "Amit",
      status: "COMPLETED",
      progress: 100,
      totalTasks: 4,
      completedTasks: 4,
      dueDate: "2026-11-30",
    },
    {
      projectId: "PRJ-005",
      projectName: "Analytics Dashboard",
      owner: "Kushal",
      status: "ON_HOLD",
      progress: 30,
      totalTasks: 10,
      completedTasks: 3,
      dueDate: "2027-03-15",
    },
  ],
};