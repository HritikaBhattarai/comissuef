
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Defines the structure of an issue received from the API.
interface Issue {
  uuid: string;
  title: string;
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

// Displays the Department Staff Dashboard.
const StaffDashboard = () => {

  // Stores the issues assigned to the logged-in staff member.
  const [issues, setIssues] = useState<Issue[]>([]);

  // Tracks whether the issues are loading.
  const [loading, setLoading] = useState(true);

  // Stores any error received during the API request.
  const [error, setError] = useState("");

  // Fetches assigned issues when the dashboard loads.
  useEffect(() => {

    // Gets the login token from browser storage.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    // Stops if the login token is missing.
    if (!token) {
      setError("Please log in again.");
      setLoading(false);
      return;
    }

    // Requests assigned issues from the Rails API.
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

        // Checks whether the API request was successful.
        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load assigned issues."
          );
        }

        // Saves the assigned issues received from the backend.
        setIssues(data.issues || []);

      } catch (error) {
        // Displays an error if the request fails.
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );

      } finally {
        // Stops loading after the request finishes.
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  // Calculates statistics using the actual issue statuses.
  const statistics = [
    {
      title: "Assigned Issues",
      value: issues.length,
      color: "text-green-800",
    },
    {
      title: "Pending",
      value: issues.filter(
        (issue) => issue.status === "reported"
      ).length,
      color: "text-yellow-600",
    },
    {
      title: "In Progress",
      value: issues.filter(
        (issue) => issue.status === "in_progress"
      ).length,
      color: "text-blue-600",
    },
    {
      title: "Resolved",
      value: issues.filter(
        (issue) => issue.status === "resolved"
      ).length,
      color: "text-emerald-600",
    },
  ];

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
    // Uses the shared layout with the staff navigation menu.
    <DashboardLayout role="department_staff" title="Staff Dashboard">

      {/* Welcome message and description. */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back!
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your assigned community issues and track their progress.
        </p>
      </div>

      {/* Displays staff issue statistics. */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">
              {item.title}
            </p>

            <h2 className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Displays the staff member's assigned issues. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Assigned issues heading. */}
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            My Assigned Issues
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View and manage the issues assigned to you.
          </p>
        </div>

        {/* Displays loading, error, empty, or actual issue data. */}
        <div className="divide-y divide-gray-100">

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
            issues.map((issue) => (
              <div
                key={issue.uuid}
                className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
              >
                {/* Displays issue information. */}
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">
                    {issue.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {issue.category} · {issue.location}
                  </p>
                </div>

                {/* Displays issue priority. */}
                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(issue.priority)}`}
                >
                  {issue.priority} Priority
                </span>

                {/* Displays issue status. */}
                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(issue.status)}`}
                >
                  {getStatusLabel(issue.status)}
                </span>

                {/* Opens the staff issues page. */}
                <a
                  href="/staff/issues"
                  className="cursor-pointer text-sm font-semibold text-green-800 hover:underline"
                >
                  View Issue
                </a>
              </div>
            ))
          )}

        </div>
      </div>

    </DashboardLayout>
  );
};

// Exports the component so App.tsx can import it.
export default StaffDashboard;
