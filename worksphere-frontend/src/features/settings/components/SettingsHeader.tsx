
import { Settings } from "lucide-react";

export default function SettingsHeader() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
        <Settings size={24} />
      </div>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account, preferences, security and workspace.
        </p>
      </div>
    </div>
  );
}
