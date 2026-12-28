
import type { Project } from "../types/project.types";

export const mockProjects: Project[] = [
  {
    id: "PRJ-001",
    name: "E-Commerce Platform",
    description:
      "Building a scalable e-commerce platform with payment integration and inventory management.",
    status: "IN_PROGRESS",
    priority: "HIGH",
    progress: 75,
    startDate: "2026-11-01",
    dueDate: "2027-01-15",
    teamMembers: 8,
    owner: "Kushal",
  },
  {
    id: "PRJ-002",
    name: "Customer Management System",
    description:
      "Centralized customer management system with analytics and reporting.",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    progress: 45,
    startDate: "2026-11-15",
    dueDate: "2027-02-10",
    teamMembers: 5,
    owner: "Rahul",
  },
  {
    id: "PRJ-003",
    name: "Mobile Banking Application",
    description:
      "Secure mobile banking application with transaction tracking.",
    status: "PLANNING",
    priority: "HIGH",
    progress: 10,
    startDate: "2026-12-20",
    dueDate: "2027-04-20",
    teamMembers: 6,
    owner: "Priya",
  },
  {
    id: "PRJ-004",
    name: "Employee Portal",
    description:
      "Internal employee portal for attendance and leave management.",
    status: "COMPLETED",
    priority: "LOW",
    progress: 100,
    startDate: "2026-08-01",
    dueDate: "2026-11-30",
    teamMembers: 4,
    owner: "Amit",
  },
  {
    id: "PRJ-005",
    name: "Analytics Dashboard",
    description:
      "Business analytics dashboard with real-time performance metrics.",
    status: "ON_HOLD",
    priority: "MEDIUM",
    progress: 30,
    startDate: "2026-10-01",
    dueDate: "2027-03-15",
    teamMembers: 3,
    owner: "Kushal",
  },
];
