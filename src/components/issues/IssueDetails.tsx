
interface IssueDetailsProps {
  // Basic information about the issue.
  title: string;
  description: string;
  category: string;
  location: string;
  priority: string;
  status: string;

  // Functions used to display status and priority.
  formatStatus: (status: string) => string;
  getStatusStyle: (status: string) => string;
  getPriorityStyle: (priority: string) => string;
}

// Displays common issue information for Manager and Staff.
const IssueDetails = ({
  title,
  description,
  category,
  location,
  priority,
  status,
  formatStatus,
  getStatusStyle,
  getPriorityStyle,
}: IssueDetailsProps) => {
  return (
    <div>
      {/* Displays priority and status badges. */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
            priority
          )}`}
        >
          {priority} Priority
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
            status
          )}`}
        >
          {formatStatus(status)}
        </span>
      </div>

      {/* Displays the issue title. */}
      <h3 className="mb-2 text-lg font-semibold text-gray-900">
        {title}
      </h3>

      {/* Displays the issue category and location. */}
      <div className="mb-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
        <p>Category: {category}</p>
        <p>Location: {location}</p>
      </div>

      {/* Displays the issue description. */}
      <p className="mb-4 text-sm leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
};

export default IssueDetails;
