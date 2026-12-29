
import { useCallback, useEffect, useState } from "react";

import type {
  TeamMember,
  CreateTeamMemberInput,
  UpdateTeamMemberInput,
} from "../types/team.types";

import {
  getInitialMembers,
  saveMembers,
} from "../services/teamService";

export default function useTeam() {
  const [members, setMembers] = useState<TeamMember[]>(
    getInitialMembers
  );

  useEffect(() => {
    saveMembers(members);
  }, [members]);

  const addMember = useCallback(
    (data: CreateTeamMemberInput): TeamMember => {
      const newMember: TeamMember = {
        ...data,
        id: `USR-${crypto.randomUUID()}`,
      };

      setMembers((current) => [
        newMember,
        ...current,
      ]);

      return newMember;
    },
    []
  );

  const updateMember = useCallback(
    (id: string, data: UpdateTeamMemberInput): void => {
      setMembers((current) =>
        current.map((member) =>
          member.id === id
            ? { ...member, ...data }
            : member
        )
      );
    },
    []
  );

  const removeMember = useCallback((id: string): void => {
    setMembers((current) =>
      current.filter((member) => member.id !== id)
    );
  }, []);

  const toggleMemberStatus = useCallback(
    (id: string): void => {
      setMembers((current) =>
        current.map((member) =>
          member.id === id
            ? {
                ...member,
                status:
                  member.status === "ACTIVE"
                    ? "INACTIVE"
                    : "ACTIVE",
              }
            : member
        )
      );
    },
    []
  );

  const getMemberById = useCallback(
    (id: string): TeamMember | undefined => {
      return members.find((member) => member.id === id);
    },
    [members]
  );

  return {
    members,
    addMember,
    updateMember,
    removeMember,
    toggleMemberStatus,
    getMemberById,
  };
}
