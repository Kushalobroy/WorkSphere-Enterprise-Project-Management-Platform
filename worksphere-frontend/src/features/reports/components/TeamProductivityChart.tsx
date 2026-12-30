
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { TeamProductivityData } from "../types/report.types";

interface TeamProductivityChartProps {
  data: TeamProductivityData[];
}

export default function TeamProductivityChart({
  data,
}: TeamProductivityChartProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-slate-900">
          Team Productivity
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Assigned versus completed tasks by team member
        </p>
      </div>

      <div className="h-[300px] w-full">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No team productivity data available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
              barGap={6}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />

              <XAxis
                dataKey="memberName"
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />

              <Legend
                verticalAlign="bottom"
                height={35}
                iconType="circle"
              />

              <Bar
                dataKey="assignedTasks"
                name="Assigned Tasks"
                fill="#93C5FD"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="completedTasks"
                name="Completed Tasks"
                fill="#2563EB"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
