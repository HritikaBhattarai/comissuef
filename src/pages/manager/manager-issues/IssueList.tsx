
import type {
  ManagerIssue,
  DepartmentStaff,
} from "../../../types/ManagerTypes";

import IssueDetails from "../../../components/issues/IssueDetails";
import AssignStaff from "./AssignStaff";

interface IssueListProps {
  issues: ManagerIssue[];
  staff: DepartmentStaff[];
  selectedStaff: Record<string, string>;
  onStaffChange: (issueUuid: string, staffId: string) => void;
  onAssign: (issueUuid: string) => void;
  onStatusChange: (issueUuid: string, status: string) => void;
  formatStatus: (status: string) => string;
  getStatusStyle: (status: string) => string;
  getPriorityStyle: (priority: string) => string;
}

// Displays manager issue cards with assignment and status controls.
const IssueList = ({
  issues,
  staff,
  selectedStaff,
  onStaffChange,
  onAssign,
  onStatusChange,
  formatStatus,
  getStatusStyle,
  getPriorityStyle,
}: IssueListProps) => {
  return (
    <div className="space-y-5">
      {issues.map((issue) => (
        // Displays one card for each issue.
        <div
          key={issue.uuid}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          {/* Uses the shared component to display issue information. */}
          <IssueDetails
            title={issue.title}
            description={issue.description}
            category={issue.category}
            location={issue.location}
            priority={issue.priority}
            status={issue.status}
            formatStatus={formatStatus}
            getStatusStyle={getStatusStyle}
            getPriorityStyle={getPriorityStyle}
          />

          {/* Allows the manager to assign an active staff member. */}
          <AssignStaff
            staff={staff}
            selectedStaff={selectedStaff[issue.uuid] || ""}
            onStaffChange={(staffId) =>
              onStaffChange(issue.uuid, staffId)
            }
            onAssign={() => onAssign(issue.uuid)}
          />

          {/* Allows the manager to update the issue status. */}
          <div className="border-t border-gray-100 pt-5">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Update Issue Status
            </label>

            <select
              value={issue.status}
              onChange={(event) =>
                onStatusChange(issue.uuid, event.target.value)
              }
              className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-700 sm:max-w-xs"
            >
              <option value="reported">Reported</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IssueList;
