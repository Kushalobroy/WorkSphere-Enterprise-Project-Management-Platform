
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  Users,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    title: "Total Projects",
    value: "24",
    change: "+12.5%",
    icon: FolderKanban,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Completed Tasks",
    value: "186",
    change: "+8.2%",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Pending Tasks",
    value: "42",
    change: "-3.4%",
    icon: Clock,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Team Members",
    value: "18",
    change: "+4.5%",
    icon: Users,
    color: "bg-purple-100 text-purple-600",
  },
];

const projects = [
  {
    name: "E-commerce Platform",
    category: "Development",
    progress: 75,
    tasks: "18/24",
    color: "bg-indigo-600",
    status: "In Progress",
  },
  {
    name: "Mobile Application",
    category: "Product Design",
    progress: 45,
    tasks: "9/20",
    color: "bg-purple-600",
    status: "In Progress",
  },
  {
    name: "CRM Dashboard",
    category: "Engineering",
    progress: 100,
    tasks: "16/16",
    color: "bg-green-600",
    status: "Completed",
  },
];

const activities = [
  {
    user: "Rahul Sharma",
    action: "completed",
    task: "Authentication module",
    time: "10 minutes ago",
  },
  {
    user: "Priya Singh",
    action: "created",
    task: "New dashboard design",
    time: "35 minutes ago",
  },
  {
    user: "Amit Kumar",
    action: "updated",
    task: "Payment integration",
    time: "1 hour ago",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">

      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track your projects and team productivity.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <span className="flex items-center text-xs font-semibold text-green-600">
                  {stat.change}
                  <ArrowUpRight size={14} />
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                {stat.title}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Projects */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Projects
            </h2>
            <p className="text-sm text-slate-500">
              Monitor your ongoing projects.
            </p>
          </div>

          <button className="text-sm font-semibold text-indigo-600">
            View all
          </button>
        </div>

        <div className="space-y-7">
          {projects.map((project) => (
            <div key={project.name}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {project.category}
                  </p>
                </div>

                <div className="text-right">
                  <span className={`rounded-full px-3 py-1 text-xs ${
                    project.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-indigo-100 text-indigo-700"
                  }`}>
                    {project.status}
                  </span>

                  <p className="mt-2 text-xs text-slate-500">
                    {project.tasks} tasks
                  </p>
                </div>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${project.color}`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>

              <p className="mt-2 text-right text-xs text-slate-500">
                {project.progress}% completed
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Activity */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Recent Activity
          </h2>
          <MoreHorizontal size={20} className="text-slate-500" />
        </div>

        <div className="space-y-5">
          {activities.map((activity) => (
            <div
              key={activity.task}
              className="flex items-start gap-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
                {activity.user.charAt(0)}
              </div>

              <div>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">
                    {activity.user}
                  </span>{" "}
                  {activity.action}{" "}
                  <span className="font-semibold">
                    {activity.task}
                  </span>
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
