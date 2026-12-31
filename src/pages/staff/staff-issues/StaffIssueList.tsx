
import IssueDetails from "../../../components/issues/IssueDetails";
import StaffStatusUpdate from "./StaffStatusUpdate";

// Defines the information needed for each assigned issue.
export interface Issue {
  uuid: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
  priority: string;
  created_at: string;
}

interface StaffIssueListProps {
  issues: Issue[];
  updatingIssue: string;
  onStatusChange: (uuid: string, newStatus: string) => void;
  getStatusLabel: (status: string) => string;
  getStatusStyle: (status: string) => string;
  getPriorityStyle: (priority: string) => string;
}

// Displays all issues assigned to the staff member.
const StaffIssueList = ({
  issues,
  updatingIssue,
  onStatusChange,
  getStatusLabel,
  getStatusStyle,
  getPriorityStyle,
}: StaffIssueListProps) => {
  return (
    <div className="divide-y divide-gray-100">
      {issues.map((issue) => (
        // Displays one card for each assigned issue.
        <div key={issue.uuid} className="p-5">

          {/* Uses the shared component to display issue information. */}
          <IssueDetails
            title={issue.title}
            description={issue.description}
            category={issue.category}
            location={issue.location}
            priority={issue.priority}
            status={issue.status}
            formatStatus={getStatusLabel}
            getStatusStyle={getStatusStyle}
            getPriorityStyle={getPriorityStyle}
          />

          {/* Allows staff to update the issue status. */}
          <StaffStatusUpdate
            status={issue.status}
            updating={updatingIssue === issue.uuid}
            onStatusChange={(newStatus) =>
              onStatusChange(issue.uuid, newStatus)
            }
          />
        </div>
      ))}
    </div>
  );
};

export default StaffIssueList;
