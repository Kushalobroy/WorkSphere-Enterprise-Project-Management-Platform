
import { useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  Clock,
  KeyRound,
  Save,
  CheckCircle2,
} from "lucide-react";

import SettingsSection from "./SettingsSection";
import ChangePasswordModal from "./ChangePasswordModal";

import type {
  SecuritySettings as SecuritySettingsType,
  UpdateSecurityInput,
} from "../types/settings.types";

interface SecuritySettingsProps {
  settings: SecuritySettingsType;
  onSave: (data: UpdateSecurityInput) => void;
}

export default function SecuritySettings({
  settings,
  onSave,
}: SecuritySettingsProps) {
  const [formData, setFormData] = useState<SecuritySettingsType>(() => ({
    ...settings,
  }));

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const updateField = <K extends keyof SecuritySettingsType>(
    field: K,
    value: SecuritySettingsType[K]
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  const toggleOptions = [
    {
      title: "Two-Factor Authentication",
      description:
        "Add an extra layer of protection to your account.",
      field: "twoFactorEnabled" as const,
      icon: ShieldCheck,
    },
    {
      title: "Login Alerts",
      description:
        "Receive alerts when a new login is detected.",
      field: "loginAlerts" as const,
      icon: LockKeyhole,
    },
  ];

  return (
    <>
      <div className="space-y-6">
        <SettingsSection
          title="Security Settings"
          description="Manage your account security and authentication preferences."
        >
          <div className="mb-6 flex items-center gap-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-600">
              <ShieldCheck size={24} />
            </div>

            <div>
              <p className="font-semibold text-emerald-900">
                Your account security settings
              </p>
              <p className="text-sm text-emerald-700">
                Review your protection settings regularly.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {toggleOptions.map((option) => {
              const Icon = option.icon;
              const enabled = formData[option.field];

              return (
                <div
                  key={option.field}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                      <Icon size={19} />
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

          <div className="mt-5 border-t border-slate-100 pt-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                <Clock size={19} />
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Session Timeout
                </p>
                <p className="text-xs text-slate-500">
                  Automatically expire inactive sessions.
                </p>
              </div>
            </div>

            <select
              value={formData.sessionTimeout}
              onChange={(event) =>
                updateField(
                  "sessionTimeout",
                  Number(event.target.value)
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 md:max-w-xs"
            >
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={60}>1 hour</option>
              <option value={120}>2 hours</option>
              <option value={480}>8 hours</option>
            </select>
          </div>

          <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Save size={16} />
              Save Security Settings
            </button>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Password & Authentication"
          description="Manage the password associated with your account."
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <KeyRound size={21} />
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Account Password
                </p>
                <p className="text-xs text-slate-500">
                  Update your password periodically.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPasswordModalOpen(true)}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Change Password
            </button>
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
            <p>
              Password changes are currently a UI demonstration.
              Actual password updates will be connected to the backend.
            </p>
          </div>
        </SettingsSection>
      </div>

      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onSubmit={(data: { currentPassword: string; newPassword: string; confirmPassword: string }) => {
            console.log("Password update requested:", data);
            setIsPasswordModalOpen(false);
        }}
      />
    </>
  );
}
