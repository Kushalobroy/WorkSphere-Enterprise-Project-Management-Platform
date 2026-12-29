
import { useMemo, useState } from "react";
import { LayoutGrid, List, Users, UserX } from "lucide-react";

import TeamHeader from "../components/TeamHeader";
import TeamStats from "../components/TeamStats";
import TeamMemberCard from "../components/TeamMemberCard";
import TeamMemberTable from "../components/TeamMemberTable";
import TeamFilters from "../components/TeamFilters";
import TeamMemberFormModal from "../components/TeamMemberFormModal";
import MemberDetailsPanel from "../components/MemberDetailsPanel";
import RemoveMemberModal from "../components/RemoveMemberModal";

import useTeam from "../hooks/useTeam";

import type {
  TeamMember,
  TeamRole,
  TeamMemberStatus,
  CreateTeamMemberInput,
} from "../types/team.types";

type ViewMode = "GRID" | "TABLE";

export default function Team() {
  const {
    members,
    addMember,
    updateMember,
    removeMember,
  } = useTeam();

  // Search and filters
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<TeamRole | "ALL">("ALL");
  const [department, setDepartment] = useState("ALL");
  const [status, setStatus] =
    useState<TeamMemberStatus | "ALL">("ALL");

  // View mode
  const [viewMode, setViewMode] =
    useState<ViewMode>("GRID");

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMember, setEditingMember] =
    useState<TeamMember | null>(null);

  const [selectedMember, setSelectedMember] =
    useState<TeamMember | null>(null);

  const [memberToRemove, setMemberToRemove] =
    useState<TeamMember | null>(null);

  // Unique departments
  const departments = useMemo(
    () =>
      Array.from(
        new Set(members.map((member) => member.department))
      ).sort(),
    [members]
  );

  // Filter members
  const filteredMembers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return members.filter((member) => {
      const matchesSearch =
        !normalizedSearch ||
        [
          member.name,
          member.email,
          member.department,
          member.designation,
          member.location,
        ].some((value) =>
          value.toLowerCase().includes(normalizedSearch)
        );

      const matchesRole =
        role === "ALL" || member.role === role;

      const matchesDepartment =
        department === "ALL" ||
        member.department === department;

      const matchesStatus =
        status === "ALL" || member.status === status;

      return (
        matchesSearch &&
        matchesRole &&
        matchesDepartment &&
        matchesStatus
      );
    });
  }, [members, search, role, department, status]);

  // Statistics
  const stats = useMemo(
    () => ({
      totalMembers: members.length,
      activeMembers: members.filter(
        (member) => member.status === "ACTIVE"
      ).length,
      managers: members.filter(
        (member) => member.role === "MANAGER"
      ).length,
      departments: departments.length,
    }),
    [members, departments]
  );

  // Open add member form
  const handleAddMember = () => {
    setEditingMember(null);
    setIsFormOpen(true);
  };

  // Open edit member form
  const handleEditMember = (member: TeamMember) => {
    setEditingMember(member);
    setSelectedMember(null);
    setIsFormOpen(true);
  };

  // Save new or updated member
  const handleFormSubmit = (data: CreateTeamMemberInput) => {
    if (editingMember) {
      updateMember(editingMember.id, data);
    } else {
      addMember(data);
    }

    setIsFormOpen(false);
    setEditingMember(null);
  };

  // Open member details
  const handleViewMember = (member: TeamMember) => {
    setSelectedMember(member);
  };

  // Close member details
  const handleCloseDetails = () => {
    setSelectedMember(null);
  };

  // Open remove confirmation
  const handleRemoveRequest = (member: TeamMember) => {
    setSelectedMember(null);
    setMemberToRemove(member);
  };

  // Confirm member removal
  const handleConfirmRemove = () => {
    if (!memberToRemove) return;

    removeMember(memberToRemove.id);
    setMemberToRemove(null);
  };

  // Close add/edit modal
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingMember(null);
  };

  // Reset all filters
  const clearFilters = () => {
    setSearch("");
    setRole("ALL");
    setDepartment("ALL");
    setStatus("ALL");
  };

  return (
    <div className="space-y-7 pb-8">

      {/* Header */}
      <TeamHeader onInvite={handleAddMember} />

      {/* Statistics */}
      <TeamStats {...stats} />

      {/* Filters */}
      <TeamFilters
        search={search}
        role={role}
        department={department}
        status={status}
        departments={departments}
        onSearchChange={setSearch}
        onRoleChange={setRole}
        onDepartmentChange={setDepartment}
        onStatusChange={setStatus}
      />

      {/* Directory toolbar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Users size={19} className="text-gray-600" />

            <h2 className="text-lg font-bold text-gray-900">
              Team Directory
            </h2>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredMembers.length} of {members.length} team members
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode("GRID")}
            aria-label="Grid view"
            aria-pressed={viewMode === "GRID"}
            className={`rounded-md p-2 transition ${
              viewMode === "GRID"
                ? "bg-indigo-50 text-indigo-600"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <LayoutGrid size={19} />
          </button>

          <button
            type="button"
            onClick={() => setViewMode("TABLE")}
            aria-label="Table view"
            aria-pressed={viewMode === "TABLE"}
            className={`rounded-md p-2 transition ${
              viewMode === "TABLE"
                ? "bg-indigo-50 text-indigo-600"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <List size={19} />
          </button>
        </div>
      </div>

      {/* Member directory */}
      {filteredMembers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <UserX size={25} className="text-gray-400" />
          </div>

          <h3 className="mt-4 font-semibold text-gray-900">
            No team members found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Try changing your filters or search keywords.
          </p>

          <button
            onClick={clearFilters}
            className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Clear all filters
          </button>
        </div>
      ) : viewMode === "GRID" ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredMembers.map((member) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              onView={handleViewMember}
              onEdit={handleEditMember}
            />
          ))}
        </div>
      ) : (
        <TeamMemberTable
          members={filteredMembers}
          onView={handleViewMember}
          onEdit={handleEditMember}
        />
      )}

      {/* Add / Edit Member */}
      <TeamMemberFormModal
        isOpen={isFormOpen}
        member={editingMember}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
      />

      {/* Member Details */}
      {selectedMember && (
        <MemberDetailsPanel
          member={
            members.find(
              (member) => member.id === selectedMember.id
            ) ?? selectedMember
          }
          onClose={handleCloseDetails}
          onEdit={handleEditMember}
          onRemove={handleRemoveRequest}
        />
      )}

      {/* Remove Confirmation */}
      <RemoveMemberModal
        isOpen={Boolean(memberToRemove)}
        member={memberToRemove}
        onClose={() => setMemberToRemove(null)}
        onConfirm={handleConfirmRemove}
      />
    </div>
  );
}
