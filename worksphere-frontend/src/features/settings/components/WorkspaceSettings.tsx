
import { useState } from "react";
import {
  Building2,
  Globe,
  LockKeyhole,
  Users,
  Save,
} from "lucide-react";

import SettingsSection from "./SettingsSection";

import type {
  WorkspaceSettings as WorkspaceSettingsType,
  UpdateWorkspaceInput,
} from "../types/settings.types";

interface WorkspaceSettingsProps {
  settings: WorkspaceSettingsType;
  onSave: (data: UpdateWorkspaceInput) => void;
}

export default function WorkspaceSettings({
  settings,
  onSave,
}: WorkspaceSettingsProps) {
  const [formData, setFormData] =
    useState<WorkspaceSettingsType>(() => ({ ...settings }));

  const updateField = <K extends keyof WorkspaceSettingsType>(
    field: K,
    value: WorkspaceSettingsType[K]
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  const permissionOptions = [
    {
      title: "Allow Member Invitations",
      description: "Allow workspace members to invite new members.",
      field: "allowMemberInvites" as const,
      icon: Users,
    },
    {
      title: "Allow Guest Access",
      description: "Allow external guests to access selected workspace resources.",
      field: "allowGuestAccess" as const,
      icon: Globe,
    },
  ];

  return (
    <SettingsSection
      title="Workspace Configuration"
      description="Manage your organization and workspace-level settings."
    >
      <div className="space-y-6">
        <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">
          <div className="rounded-xl bg-white p-3 text-blue-600">
            <Building2 size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-blue-950">
              Workspace Administration
            </h3>
            <p className="text-sm text-blue-700">
              Configure how your team collaborates in WorkSphere.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Workspace Name
            </label>
            <input
              type="text"
              value={formData.workspaceName}
              onChange={(event) =>
                updateField("workspaceName", event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
              placeholder="Enter workspace name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Organization Name
            </label>
            <input
              type="text"
              value={formData.organizationName}
              onChange={(event) =>
                updateField("organizationName", event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
              placeholder="Enter organization name"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Workspace Description
            </label>
            <textarea
              value={formData.workspaceDescription}
              onChange={(event) =>
                updateField("workspaceDescription", event.target.value)
              }
              rows={4}
              maxLength={300}
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              placeholder="Describe your workspace..."
            />
            <p className="mt-1 text-right text-xs text-slate-400">
              {formData.workspaceDescription.length}/300
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <div className="mb-3 flex items-center gap-2">
            <LockKeyhole size={18} className="text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              Project Visibility
            </h3>
          </div>

          <select
            value={formData.defaultProjectVisibility}
            onChange={(event) =>
              updateField(
                "defaultProjectVisibility",
                event.target.value as WorkspaceSettingsType["defaultProjectVisibility"]
              )
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 md:max-w-sm"
          >
            <option value="PRIVATE">Private — Members only</option>
            <option value="PUBLIC">Public — All workspace members</option>
          </select>

          <p className="mt-2 text-xs text-slate-500">
            This setting defines the default visibility for newly created projects.
          </p>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <h3 className="mb-2 text-sm font-semibold text-slate-800">
            Workspace Permissions
          </h3>

          <div className="divide-y divide-slate-100">
            {permissionOptions.map((option) => {
              const Icon = option.icon;
              const enabled = formData[option.field];

              return (
                <div
                  key={option.field}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {option.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {option.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label={option.title}
                    aria-checked={enabled}
                    onClick={() =>
                      updateField(option.field, !enabled)
                    }
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                      enabled ? "bg-blue-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                        enabled ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Save size={16} />
            Save Workspace Settings
          </button>
        </div>
      </div>
    </SettingsSection>
  );
}
