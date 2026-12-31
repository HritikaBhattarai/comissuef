
// Imports the report card and its Issue type.
import ReportCard, { type Issue } from "./ReportCard";

// Defines the properties required by the ReportList component.
interface ReportListProps {
  issues: Issue[];
  apiBaseUrl: string;
  getStatusLabel: (status: string) => string;
  getStatusStyle: (status: string) => string;
  formatDate: (date: string) => string;
}

// Displays all reports matching the selected filter.
function ReportList({
  issues,
  apiBaseUrl,
  getStatusLabel,
  getStatusStyle,
  formatDate,
}: ReportListProps) {
  // Displays a message when no reports match the selected filter.
  if (issues.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
        No reports found for this status.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Creates a report card for each issue. */}
      {issues.map((issue) => (
        <ReportCard
          key={issue.uuid}
          issue={issue}
          apiBaseUrl={apiBaseUrl}
          getStatusLabel={getStatusLabel}
          getStatusStyle={getStatusStyle}
          formatDate={formatDate}
        />
      ))}
    </div>
  );
}

export default ReportList;
