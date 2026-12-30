
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

import type { TaskDistributionData } from "../types/report.types";

interface TaskDistributionChartProps {
  data: TaskDistributionData[];
}

export default function TaskDistributionChart({
  data,
}: TaskDistributionChartProps) {
  const totalTasks = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-slate-900">
          Task Distribution
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Breakdown of tasks by their current status
        </p>
      </div>

      <div className="relative h-[300px] w-full">
        {totalTasks === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No task distribution data available.
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="45%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((entry) => (
                    <Cell
                      key={entry.status}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value, name) => [
                    `${value} tasks`,
                    name,
                  ]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    fontSize: "12px",
                  }}
                />

                <Legend
                  verticalAlign="bottom"
                  align="center"
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-10">
              <div className="text-center">
                <p className="text-3xl font-bold text-slate-900">
                  {totalTasks}
                </p>
                <p className="text-xs text-slate-500">Total Tasks</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
