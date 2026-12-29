
export type TeamRole = "ADMIN" | "MANAGER" | "MEMBER";

export type TeamMemberStatus = "ACTIVE" | "INACTIVE";

export type EmploymentType =
  | "FULL_TIME"
  | "CONTRACT"
  | "INTERN";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar: string;
  initials: string;
  role: TeamRole;
  designation: string;
  department: string;
  status: TeamMemberStatus;
  employmentType: EmploymentType;
  phone: string;
  location: string;
  joinedAt: string;
  skills: string[];
  projectsCount: number;
  tasksCompleted: number;
  bio: string;
}

export type CreateTeamMemberInput = Omit<
  TeamMember,
  "id"
>;

export type UpdateTeamMemberInput =
  Partial<CreateTeamMemberInput>;
