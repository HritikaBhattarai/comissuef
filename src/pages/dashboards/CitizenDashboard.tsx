
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Defines the structure of an issue received from the API.
interface Issue {
  uuid: string;
  title: string;
  category: string;
  location: string;
  status: string;
  created_at: string;
}

// Defines the structure of the API response.
interface IssuesResponse {
  total_issues: number;
  issues: Issue[];
}

// Displays the Citizen Dashboard.
const CitizenDashboard = () => {

  // Stores the issues received from the backend.
  const [issues, setIssues] = useState<Issue[]>([]);

  // Tracks whether the issues are loading.
  const [loading, setLoading] = useState(true);

  // Stores any error received during the API request.
  const [error, setError] = useState("");

  // Fetches the logged-in citizen's issues when the page loads.
  useEffect(() => {

    // Gets the login token from the browser storage.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    // Stops if the login token is missing.
    if (!token) {
      setError("Please log in again.");
      setLoading(false);
      return;
    }

    // Requests the citizen's issues from the Rails API.
    const fetchIssues = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:3000/api/v1/issues",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        // Converts the response into JSON.
        const data: IssuesResponse & { message?: string } =
          await response.json();

        // Checks whether the API request was successful.
        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load reports."
          );
        }

        // Saves the issues received from the backend.
        setIssues(data.issues || []);

      } catch (error) {
        // Displays an error if the request fails.
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );

      } finally {
        // Stops the loading state after the request finishes.
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  // Calculates statistics using the actual issue statuses.
  const statistics = [
    {
      title: "Total Reports",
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

  // Sorts reports by date and gets the three latest issues.
   const recentIssues = [...issues]
  .sort(
    (a, b) =>
      new Date(b.created_at).getTime() -
      new Date(a.created_at).getTime()
  )
  .slice(0, 3);

  // Converts backend status values into readable labels.
  const getStatusLabel = (status: string) => {
    if (status === "reported") return "Pending";
    if (status === "in_progress") return "In Progress";
    if (status === "resolved") return "Resolved";

    return status;
  };

  // Returns a different background color for each issue status.
  const getStatusStyle = (status: string) => {
    if (status === "resolved") {
      return "bg-green-100 text-green-800";
    }

    if (status === "in_progress") {
      return "bg-blue-100 text-blue-800";
    }

    return "bg-yellow-100 text-yellow-800";
  };

  return (
    <DashboardLayout role="citizen" title="Dashboard">

      {/* Welcome message and report button. */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back!
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Here's an overview of your community issue reports.
          </p>
        </div>

        <a
          href="/citizen/report"
          className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-900"
        >
          + Report an Issue
        </a>
      </div>

      {/* Displays the citizen's issue statistics. */}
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

      {/* Displays the recently reported issues section. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Reports
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track the latest updates on your reported issues.
            </p>
          </div>

          <a
            href="/citizen/issues"
            className="cursor-pointer text-sm font-semibold text-green-800 hover:underline"
          >
            View All
          </a>
        </div>

        {/* Displays loading, error, empty, or actual report data. */}
        <div className="divide-y divide-gray-100">

          {loading ? (
            <p className="p-5 text-sm text-gray-500">
              Loading reports...
            </p>

          ) : error ? (
            <p className="p-5 text-sm text-red-600">
              {error}
            </p>

          ) : recentIssues.length === 0 ? (
            <p className="p-5 text-sm text-gray-500">
              You haven't reported any issues yet.
            </p>

          ) : (
            recentIssues.map((issue) => (
              <div
                key={issue.uuid}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-medium text-gray-800">
                    {issue.title}
                  </h3>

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
            ))
          )}

        </div>
      </div>

    </DashboardLayout>
  );
};

export default CitizenDashboard;
