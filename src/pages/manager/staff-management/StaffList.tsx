import { Pencil, UserX, UserCheck } from "lucide-react";
import type { DepartmentStaff } from "../../../types/DepartmentStaff";

import EditStaffForm from "./EditStaffForm";

interface StaffListProps {
  staff: DepartmentStaff[];
  loading: boolean;
  editingId: number | null;
  editName: string;
  editEmail: string;
  setEditName: (value: string) => void;
  setEditEmail: (value: string) => void;
  onEdit: (member: DepartmentStaff) => void;
  onUpdate: (event: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  onToggleStatus: (member: DepartmentStaff) => void;
}

const StaffList = ({
  staff,
  loading,
  editingId,
  editName,
  editEmail,
  setEditName,
  setEditEmail,
  onEdit,
  onUpdate,
  onCancel,
  onToggleStatus,
}: StaffListProps) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Department Staff
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          View staff information and their current workload.
        </p>
      </div>

      {loading ? (
        <p className="p-5 text-sm text-gray-500">
          Loading staff members...
        </p>
      ) : staff.length === 0 ? (
        <p className="p-5 text-sm text-gray-500">
          No staff members found.
        </p>
      ) : (
        <div className="divide-y divide-gray-100">
          {staff.map((member) => (
            <div
              key={member.id}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex-1">
                {editingId === member.id ? (
                  <EditStaffForm
                    editName={editName}
                    editEmail={editEmail}
                    setEditName={setEditName}
                    setEditEmail={setEditEmail}
                    onSubmit={onUpdate}
                    onCancel={onCancel}
                  />
                ) : (
                  <>
                    <h3 className="font-medium text-gray-900">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {member.email}
                    </p>

                    <span
                      className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        member.active
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {member.active ? "Active" : "Inactive"}
                    </span>
                  </>
                )}
              </div>

              <div className="text-sm text-gray-600">
                <span className="font-medium">
                  {member.assigned_issues}
                </span>{" "}
                assigned ·{" "}
                <span className="font-medium text-green-700">
                  {member.completed_issues}
                </span>{" "}
                completed
              </div>

              {editingId !== member.id && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(member)}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <Pencil size={16} /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleStatus(member)}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                      member.active
                        ? "bg-red-50 text-red-700 hover:bg-red-100"
                        : "bg-green-50 text-green-700 hover:bg-green-100"
                    }`}
                  >
                    {member.active ? (
                      <>
                        <UserX size={16} /> Deactivate
                      </>
                    ) : (
                      <>
                        <UserCheck size={16} /> Reactivate
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StaffList;
