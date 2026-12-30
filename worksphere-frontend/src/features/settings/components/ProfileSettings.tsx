
import { useState } from "react";
import { Camera, Save, X, UserRound } from "lucide-react";

import SettingsSection from "./SettingsSection";

import type {
  UserProfile,
  UpdateProfileInput,
} from "../types/settings.types";

interface ProfileSettingsProps {
  profile: UserProfile;
  onSave: (data: UpdateProfileInput) => void;
}

export default function ProfileSettings({
  profile,
  onSave,
}: ProfileSettingsProps) {
  const [formData, setFormData] = useState<UserProfile>(() => ({
    ...profile,
  }));

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (
    field: keyof UserProfile,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      return;
    }

    onSave({
      name: formData.name.trim(),
      email: formData.email.trim(),
      designation: formData.designation,
      department: formData.department,
      phone: formData.phone,
      location: formData.location,
      bio: formData.bio,
      initials: formData.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({ ...profile });
    setIsEditing(false);
  };

  return (
    <SettingsSection
      title="Profile Information"
      description="Manage your personal information and public profile."
    >
      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
            {formData.avatar ? (
              <img
                src={formData.avatar}
                alt={formData.name}
                className="h-full w-full object-cover"
              />
            ) : (
              formData.initials || <UserRound size={30} />
            )}

            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition hover:opacity-100">
              <Camera className="text-white" size={22} />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              {formData.name}
            </h3>
            <p className="text-sm text-slate-500">
              {formData.designation}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Avatar upload will be available with backend integration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { label: "Full Name", field: "name", required: true },
            { label: "Email Address", field: "email", required: true },
            { label: "Designation", field: "designation" },
            { label: "Department", field: "department" },
            { label: "Phone Number", field: "phone" },
            { label: "Location", field: "location" },
          ].map((item) => (
            <div key={item.field}>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {item.label}
              </label>

              <input
                type={item.field === "email" ? "email" : "text"}
                value={
                  formData[item.field as keyof UserProfile] as string
                }
                onChange={(event) =>
                  handleChange(
                    item.field as keyof UserProfile,
                    event.target.value
                  )
                }
                disabled={!isEditing}
                required={item.required}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-500"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            About Me
          </label>

          <textarea
            value={formData.bio}
            onChange={(event) =>
              handleChange("bio", event.target.value)
            }
            disabled={!isEditing}
            rows={4}
            maxLength={300}
            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-500"
            placeholder="Tell us something about yourself..."
          />

          <p className="mt-1 text-right text-xs text-slate-400">
            {formData.bio.length}/300
          </p>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Save size={16} />
                Save Changes
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Edit Profile
            </button>
          )}
        </div>
      </form>
    </SettingsSection>
  );
}
