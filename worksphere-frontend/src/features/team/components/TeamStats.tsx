
import {
  Users,
  UserCheck,
  ShieldCheck,
  Building2,
} from "lucide-react";

interface TeamStatsProps {
  totalMembers: number;
  activeMembers: number;
  managers: number;
  departments: number;
}

export default function TeamStats({
  totalMembers,
  activeMembers,
  managers,
  departments,
}: TeamStatsProps) {
  const stats = [
    {
      label: "Total Members",
      value: totalMembers,
      icon: Users,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Active Members",
      value: activeMembers,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Managers",
      value: managers,
      icon: ShieldCheck,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Departments",
      value: departments,
      icon: Building2,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
              </div>

              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon size={22} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
