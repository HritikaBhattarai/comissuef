
import Button from "../../../components/Button";
import type { DepartmentStaff } from "../../../types/ManagerTypes";

interface AssignStaffProps {
  staff: DepartmentStaff[];
  selectedStaff: string;
  onStaffChange: (staffId: string) => void;
  onAssign: () => void;
}

const AssignStaff = ({
  staff,
  selectedStaff,
  onStaffChange,
  onAssign,
}: AssignStaffProps) => {
  // Only active staff can receive new issues.
  const activeStaff = staff.filter((member) => member.active);

  return (
    <div className="mb-5 border-t border-gray-100 pt-5">
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Assign Department Staff
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={selectedStaff}
          onChange={(event) => onStaffChange(event.target.value)}
          className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-700 sm:max-w-xs"
        >
          <option value="">Select Staff</option>

          {activeStaff.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>

        <div className="w-fit">
          <Button onClick={onAssign}>
            Assign Staff
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssignStaff;
