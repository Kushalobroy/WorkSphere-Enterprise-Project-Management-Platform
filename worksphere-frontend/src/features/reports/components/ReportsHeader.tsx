
import { BarChart3 } from "lucide-react";

export default function ReportsHeader() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <BarChart3 size={23} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Reports & Analytics
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track project performance, team productivity, and task progress.
          </p>
        </div>
      </div>
    </div>
  );
}
