
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ProjectProgressData } from "../types/report.types";

interface ProjectProgressChartProps {
  data: ProjectProgressData[];
}

const getProgressColor = (status: string) => {
  switch (status) {
    case "COMPLETED":
      return "#10B981";
    case "ON_HOLD":
      return "#F59E0B";
    case "PLANNING":
      return "#8B5CF6";
    default:
      return "#3B82F6";
  }
};

export default function ProjectProgressChart({
  data,
}: ProjectProgressChartProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-slate-900">
          Project Progress
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Completion percentage across projects
        </p>
      </div>

      <div className="h-[300px] w-full">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No project progress data available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 5, right: 35, left: 10, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke="#E2E8F0"
              />

              <XAxis
                type="number"
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                type="category"
                dataKey="projectName"
                width={125}
                tick={{ fill: "#475569", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                formatter={(value) => [`${value}%`, "Progress"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />

              <Bar
                dataKey="progress"
                name="Progress"
                radius={[0, 6, 6, 0]}
                barSize={20}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.projectId}
                    fill={getProgressColor(entry.status)}
                  />
                ))}

                <LabelList
                  dataKey="progress"
                  position="right"
                  formatter={(value) => `${value}%`}
                  style={{
                    fill: "#475569",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
