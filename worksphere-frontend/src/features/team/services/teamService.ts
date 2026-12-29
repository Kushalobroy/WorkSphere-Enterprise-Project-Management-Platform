
import { mockMembers } from "../data/mockMembers";
import type { TeamMember } from "../types/team.types";

const STORAGE_KEY = "worksphere_team_members";

export function getInitialMembers(): TeamMember[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return mockMembers;
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return mockMembers;
    }

    return parsed as TeamMember[];
  } catch {
    return mockMembers;
  }
}

export function saveMembers(members: TeamMember[]): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(members)
    );
  } catch (error) {
    console.error("Unable to save team members:", error);
  }
}
