
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Defines the structure of an assigned issue.
interface Issue {
  uuid: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
  priority: string;
  created_at: string;
}

// Defines the structure of the API response.
interface IssuesResponse {
  total_issues: number;
  issues: Issue[];
  message?: string;
}

// Displays all issues assigned to the staff member.
const StaffIssues = () => {

  // Stores assigned issues received from the backend.
  const [issues, setIssues] = useState<Issue[]>([]);

  // Tracks whether issues are loading.
  const [loading, setLoading] = useState(true);

  // Stores any API error.
  const [error, setError] = useState("");

  // Fetches assigned issues when the page loads.
  useEffect(() => {

    // Gets the login token from browser storage.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    // Stops if the token is missing.
    if (!token) {
      setError("Please log in again.");
      setLoading(false);
      return;
    }

    // Gets assigned issues from the Rails API.
    const fetchIssues = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:3000/api/v1/staff/issues",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        // Converts the response into JSON.
        const data: IssuesResponse = await response.json();

        // Checks whether the request was successful.
        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load assigned issues."
          );
        }

        // Saves the assigned issues.
        setIssues(data.issues || []);

      } catch (error) {
        // Displays an error if the request fails.
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );

      } finally {
        // Stops the loading state.
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  // Converts backend status values into readable labels.
  const getStatusLabel = (status: string) => {
    if (status === "reported") return "Pending";
    if (status === "in_progress") return "In Progress";
    if (status === "resolved") return "Resolved";

    return status;
  };

  // Returns a background color based on issue status.
  const getStatusStyle = (status: string) => {
    if (status === "resolved") {
      return "bg-green-100 text-green-800";
    }

    if (status === "in_progress") {
      return "bg-blue-100 text-blue-800";
    }

    return "bg-yellow-100 text-yellow-800";
  };

  // Returns a background color based on issue priority.
  const getPriorityStyle = (priority: string) => {
    if (priority === "high") {
      return "bg-red-100 text-red-700";
    }

    if (priority === "medium") {
      return "bg-orange-100 text-orange-700";
    }

    return "bg-gray-100 text-gray-700";
  };

  return (
    <DashboardLayout
      role="department_staff"
      title="My Assigned Issues"
    >

      {/* Page heading. */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          My Assigned Issues
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View and manage the community issues assigned to you.
        </p>
      </div>

      {/* Displays loading, error, empty, or issue data. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        {loading ? (
          <p className="p-5 text-sm text-gray-500">
            Loading assigned issues...
          </p>

        ) : error ? (
          <p className="p-5 text-sm text-red-600">
            {error}
          </p>

        ) : issues.length === 0 ? (
          <p className="p-5 text-sm text-gray-500">
            No issues have been assigned to you yet.
          </p>

        ) : (
          <div className="divide-y divide-gray-100">

            {issues.map((issue) => (
              <div
                key={issue.uuid}
                className="p-5"
              >

                {/* Issue title and description. */}
                <h2 className="text-lg font-semibold text-gray-900">
                  {issue.title}
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  {issue.description}
                </p>

                {/* Issue category and location. */}
                <p className="mt-3 text-sm text-gray-500">
                  {issue.category} · {issue.location}
                </p>

                {/* Issue priority and status. */}
                <div className="mt-4 flex flex-wrap gap-3">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(issue.priority)}`}
                  >
                    {issue.priority} Priority
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(issue.status)}`}
                  >
                    {getStatusLabel(issue.status)}
                  </span>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </DashboardLayout>
  );
};

// Exports the page so App.tsx can import it.
export default StaffIssues;
