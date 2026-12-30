
import { useState, type FormEvent } from "react";
import { X, LockKeyhole, Eye, EyeOff, Save } from "lucide-react";

interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ChangePasswordData) => void;
}

export default function ChangePasswordModal({
  isOpen,
  onClose,
  onSubmit,
}: ChangePasswordModalProps) {
  const [formData, setFormData] = useState<ChangePasswordData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [error, setError] = useState("");

  if (!isOpen) return null;

  const updateField = (
    field: keyof ChangePasswordData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
    setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      setError("New password must be different from current password.");
      return;
    }

    onSubmit(formData);

    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setError("");
  };

  const passwordFields = [
    {
      label: "Current Password",
      field: "currentPassword" as const,
      visibility: "current" as const,
    },
    {
      label: "New Password",
      field: "newPassword" as const,
      visibility: "new" as const,
    },
    {
      label: "Confirm New Password",
      field: "confirmPassword" as const,
      visibility: "confirm" as const,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="change-password-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-6 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <LockKeyhole size={22} />
            </div>
            <div>
              <h2
                id="change-password-title"
                className="text-lg font-bold text-slate-900"
              >
                Change Password
              </h2>
              <p className="text-sm text-slate-500">
                Update your account password.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {passwordFields.map((item) => (
            <div key={item.field}>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {item.label}
              </label>

              <div className="relative">
                <input
                  type={
                    showPasswords[item.visibility] ? "text" : "password"
                  }
                  value={formData[item.field]}
                  onChange={(event) =>
                    updateField(item.field, event.target.value)
                  }
                  required
                  minLength={item.field === "newPassword" ? 8 : undefined}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 pr-11 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder={`Enter ${item.label.toLowerCase()}`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPasswords((previous) => ({
                      ...previous,
                      [item.visibility]: !previous[item.visibility],
                    }))
                  }
                  aria-label={`Toggle ${item.label.toLowerCase()} visibility`}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPasswords[item.visibility] ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          ))}

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Save size={16} />
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
