
import type { ElementType } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Minus,
} from "lucide-react";

interface ReportStatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: ElementType;
  iconColor: string;
  iconBackground: string;
  change?: number;
  changeLabel?: string;
}

export default function ReportStatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBackground,
  change,
  changeLabel = "vs previous period",
}: ReportStatCardProps) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  const changeColor = isPositive
    ? "text-emerald-600"
    : isNegative
      ? "text-red-600"
      : "text-slate-500";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBackground} ${iconColor}`}
        >
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {change !== undefined && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold ${changeColor}`}
          >
            {isPositive ? (
              <ArrowUpRight size={15} />
            ) : isNegative ? (
              <ArrowDownRight size={15} />
            ) : (
              <Minus size={15} />
            )}

            {Math.abs(change)}%
          </span>
        )}

        <span className="text-xs text-slate-400">
          {change !== undefined ? changeLabel : description}
        </span>
      </div>
    </div>
  );
}