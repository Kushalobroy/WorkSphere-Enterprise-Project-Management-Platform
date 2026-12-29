
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, UserPlus, Save } from "lucide-react";

import type {
  TeamMember,
  CreateTeamMemberInput,
} from "../types/team.types";

const memberSchema = z.object({
  name: z.string().min(3, "Name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  role: z.enum(["ADMIN", "MANAGER", "MEMBER"]),
  designation: z.string().min(2, "Designation is required"),
  department: z.string().min(2, "Department is required"),
  status: z.enum(["ACTIVE", "INACTIVE"]),
  employmentType: z.enum(["FULL_TIME", "CONTRACT", "INTERN"]),
  phone: z.string().min(7, "Enter a valid phone number"),
  location: z.string().min(2, "Location is required"),
  joinedAt: z.string().min(1, "Joining date is required"),
  skills: z.string(),
  projectsCount: z.coerce.number().min(0),
  tasksCompleted: z.coerce.number().min(0),
  bio: z.string().min(10, "Bio must contain at least 10 characters"),
});

type MemberFormValues = z.infer<typeof memberSchema>;

interface TeamMemberFormModalProps {
  isOpen: boolean;
  member?: TeamMember | null;
  onClose: () => void;
  onSubmit: (data: CreateTeamMemberInput) => void;
}

const defaultValues: MemberFormValues = {
  name: "",
  email: "",
  role: "MEMBER",
  designation: "",
  department: "Engineering",
  status: "ACTIVE",
  employmentType: "FULL_TIME",
  phone: "",
  location: "",
  joinedAt: new Date().toISOString().slice(0, 10),
  skills: "",
  projectsCount: 0,
  tasksCompleted: 0,
  bio: "",
};

const departments = [
  "Engineering",
  "Product",
  "Design",
  "Quality Assurance",
  "DevOps",
  "Marketing",
  "Human Resources",
  "Finance",
];

export default function TeamMemberFormModal({
  isOpen,
  member,
  onClose,
  onSubmit,
}: TeamMemberFormModalProps) {
  const isEditing = Boolean(member);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MemberFormValues>({
    resolver: zodResolver(memberSchema),
    defaultValues,
  });

  useEffect(() => {
    if (!isOpen) return;

    if (member) {
      reset({
        ...member,
        skills: member.skills.join(", "),
      });
    } else {
      reset(defaultValues);
    }
  }, [isOpen, member, reset]);

  if (!isOpen) return null;

  const submitForm = (values: MemberFormValues) => {
    const initials = values.name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const data: CreateTeamMemberInput = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      avatar: member?.avatar ?? "",
      initials,
      role: values.role,
      designation: values.designation.trim(),
      department: values.department,
      status: values.status,
      employmentType: values.employmentType,
      phone: values.phone.trim(),
      location: values.location.trim(),
      joinedAt: values.joinedAt,
      skills: values.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      projectsCount: values.projectsCount,
      tasksCompleted: values.tasksCompleted,
      bio: values.bio.trim(),
    };

    onSubmit(data);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <UserPlus className="text-indigo-600" size={21} />
              <h2 className="text-lg font-bold text-gray-900">
                {isEditing ? "Edit Team Member" : "Add Team Member"}
              </h2>
            </div>
            <p className="mt-1 text-sm text-gray-500">
              {isEditing
                ? "Update team member information."
                : "Add a new member to your organization."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit(submitForm)}
          className="overflow-y-auto p-6"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                {...register("name")}
                placeholder="Enter full name"
                className={inputClass}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                {...register("email")}
                type="email"
                placeholder="name@example.com"
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Designation *</label>
              <input
                {...register("designation")}
                placeholder="Software Engineer"
                className={inputClass}
              />
              {errors.designation && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.designation.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Department *</label>
              <select {...register("department")} className={inputClass}>
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.department.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Role *</label>
              <select {...register("role")} className={inputClass}>
                <option value="MEMBER">Member</option>
                <option value="MANAGER">Manager</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Employment Type *</label>
              <select
                {...register("employmentType")}
                className={inputClass}
              >
                <option value="FULL_TIME">Full Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERN">Intern</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Status *</label>
              <select {...register("status")} className={inputClass}>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Phone Number *</label>
              <input
                {...register("phone")}
                placeholder="+91 9876543210"
                className={inputClass}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Location *</label>
              <input
                {...register("location")}
                placeholder="Varanasi, India"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Joining Date *</label>
              <input
                type="date"
                {...register("joinedAt")}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Projects Count</label>
              <input
                type="number"
                min="0"
                {...register("projectsCount")}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Tasks Completed</label>
              <input
                type="number"
                min="0"
                {...register("tasksCompleted")}
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Skills</label>
              <input
                {...register("skills")}
                placeholder="Java, Spring Boot, React, MySQL"
                className={inputClass}
              />
              <p className="mt-1 text-xs text-gray-400">
                Separate skills using commas.
              </p>
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Professional Bio *</label>
              <textarea
                {...register("bio")}
                rows={3}
                placeholder="Write a short professional introduction..."
                className={inputClass}
              />
              {errors.bio && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.bio.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-7 flex justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save size={17} />
              {isEditing ? "Save Changes" : "Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
