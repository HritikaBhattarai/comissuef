
// Defines the information returned for each issue.
export interface Issue {
  uuid: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
  priority: string;
  created_at: string;
  photo_url: string | null;
}

// Defines the properties required by the ReportCard component.
interface ReportCardProps {
  issue: Issue;
  apiBaseUrl: string;
  getStatusLabel: (status: string) => string;
  getStatusStyle: (status: string) => string;
  formatDate: (date: string) => string;
}

// Displays one citizen report with its details and uploaded photo.
function ReportCard({
  issue,
  apiBaseUrl,
  getStatusLabel,
  getStatusStyle,
  formatDate,
}: ReportCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      {/* Displays the issue title, category, location and status. */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            {issue.title}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {issue.category} · {issue.location}
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(issue.status)}`}
        >
          {getStatusLabel(issue.status)}
        </span>
      </div>

      {/* Displays the issue description. */}
      <p className="mt-4 text-sm leading-6 text-gray-600">
        {issue.description}
      </p>

      {/* Displays the uploaded photo when one is available. */}
      {issue.photo_url ? (
        <div className="mt-4">
          <p className="mb-2 text-sm font-medium text-gray-700">
            Uploaded Photo
          </p>

          <img
            src={`${apiBaseUrl}${issue.photo_url}`}
            alt={`Photo of ${issue.title}`}
            className="max-h-64 w-full rounded-lg border border-gray-200 object-contain object-left"
          />
        </div>
      ) : (
        <p className="mt-4 text-sm text-gray-400">
          No photo uploaded.
        </p>
      )}

      {/* Displays the issue priority and submission date. */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-gray-100 pt-4 text-sm">
        <p className="text-gray-500">
          Priority:{" "}
          <span className="font-medium capitalize text-gray-800">
            {issue.priority}
          </span>
        </p>

        <p className="text-gray-500">
          Reported on:{" "}
          <span className="font-medium text-gray-800">
            {formatDate(issue.created_at)}
          </span>
        </p>
      </div>
    </div>
  );
}

export default ReportCard;
