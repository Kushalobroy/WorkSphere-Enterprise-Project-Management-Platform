
import type {
  AppNotification,
  NotificationPreferences,
} from "../types/notification.types";

export const mockNotifications: AppNotification[] = [
  {
    id: "NOT-001",
    title: "Task assigned to you",
    message:
      "Rahul Sharma assigned you the task 'Implement user authentication'.",
    category: "TASK",
    priority: "HIGH",
    isRead: false,
    createdAt: "2026-12-29T10:30:00",
    actionUrl: "/tasks",
    actor: "Rahul Sharma",
  },
  {
    id: "NOT-002",
    title: "Project deadline approaching",
    message:
      "The E-Commerce Platform authentication module is due tomorrow.",
    category: "PROJECT",
    priority: "HIGH",
    isRead: false,
    createdAt: "2026-12-29T09:15:00",
    actionUrl: "/projects",
    actor: "System",
  },
  {
    id: "NOT-003",
    title: "Team meeting scheduled",
    message:
      "Sprint Planning Meeting is scheduled for December 29 at 10:00 AM.",
    category: "MEETING",
    priority: "MEDIUM",
    isRead: false,
    createdAt: "2026-12-29T08:00:00",
    actionUrl: "/calendar",
    actor: "Priya Singh",
  },
  {
    id: "NOT-004",
    title: "New team member added",
    message:
      "Sarah Johnson has joined the Design department.",
    category: "TEAM",
    priority: "LOW",
    isRead: true,
    createdAt: "2026-12-28T16:45:00",
    actionUrl: "/team",
    actor: "Admin",
  },
  {
    id: "NOT-005",
    title: "Task completed",
    message:
      "Rahul Sharma completed the payment workflow testing task.",
    category: "TASK",
    priority: "LOW",
    isRead: true,
    createdAt: "2026-12-28T14:20:00",
    actionUrl: "/tasks",
    actor: "Rahul Sharma",
  },
  {
    id: "NOT-006",
    title: "Project status updated",
    message:
      "The Customer Management System project is now in progress.",
    category: "PROJECT",
    priority: "MEDIUM",
    isRead: false,
    createdAt: "2026-12-28T11:30:00",
    actionUrl: "/projects",
    actor: "Rahul Sharma",
  },
  {
    id: "NOT-007",
    title: "Security reminder",
    message:
      "Review your account security settings and password regularly.",
    category: "SYSTEM",
    priority: "MEDIUM",
    isRead: true,
    createdAt: "2026-12-27T09:00:00",
    actionUrl: "/settings",
    actor: "WorkSphere",
  },
  {
    id: "NOT-008",
    title: "Upcoming team review",
    message:
      "Team Performance Review is scheduled for January 5, 2027.",
    category: "MEETING",
    priority: "LOW",
    isRead: false,
    createdAt: "2026-12-26T13:00:00",
    actionUrl: "/calendar",
    actor: "Priya Singh",
  },
];

export const defaultNotificationPreferences: NotificationPreferences = {
  emailNotifications: true,
  pushNotifications: false,
  taskUpdates: true,
  projectUpdates: true,
  teamUpdates: true,
  meetingReminders: true,
  systemAlerts: true,
};
