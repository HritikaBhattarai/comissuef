
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Defines the information returned for each issue.
interface Issue {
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

// Defines the response returned by the issues API.
interface IssuesResponse {
  message: string;
  total_issues: number;
  issues: Issue[];
}

// Defines the available status filters.
type StatusFilter = "all" | "reported" | "in_progress" | "resolved";

// Base URL of the Rails backend.
const API_BASE_URL = "http://127.0.0.1:3000";

// Displays all issues reported by the logged-in Citizen.
function MyReports() {
  // Stores all issues retrieved from the backend.
  const [issues, setIssues] = useState<Issue[]>([]);

  // Stores the loading and error information.
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Stores the currently selected status filter.
  const [activeFilter, setActiveFilter] =
    useState<StatusFilter>("all");

  // Retrieves the Citizen's issues from the Rails API.
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        // Gets the login token from browser storage.
        const token =
          localStorage.getItem("token") ||
          sessionStorage.getItem("token");

        // Checks whether the Citizen is logged in.
        if (!token) {
          throw new Error("Please log in again.");
        }

        // Requests all issues belonging to the logged-in Citizen.
        const response = await fetch(
          `${API_BASE_URL}/api/v1/issues`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        // Converts the API response into JSON.
        const data: IssuesResponse = await response.json();

        // Displays an error if the request was unsuccessful.
        if (!response.ok) {
          throw new Error(
            data.message || "Unable to retrieve your reports."
          );
        }

        // Stores the retrieved issues.
        setIssues(data.issues || []);
      } catch (err) {
        // Stores the error message if something goes wrong.
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        // Hides the loading message after the request finishes.
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  // Converts backend status values into readable labels.
  const getStatusLabel = (status: string) => {
    switch (status) {
      case "reported":
        return "Pending";
      case "in_progress":
        return "In Progress";
      case "resolved":
        return "Resolved";
      default:
        return status;
    }
  };

  // Returns different colors for each issue status.
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "reported":
        return "bg-yellow-50 text-yellow-700";
      case "in_progress":
        return "bg-blue-50 text-blue-700";
      case "resolved":
        return "bg-green-50 text-green-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // Formats the issue creation date for display.
  const formatDate = (date: string) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Shows only the issues matching the selected filter.
  const filteredIssues = issues.filter((issue) => {
    if (activeFilter === "all") return true;

    return issue.status === activeFilter;
  });

  // Stores the available status filters and their labels.
  const filters: { label: string; value: StatusFilter }[] = [
    { label: "All Reports", value: "all" },
    { label: "Pending", value: "reported" },
    { label: "In Progress", value: "in_progress" },
    { label: "Resolved", value: "resolved" },
  ];

  return (
    <DashboardLayout role="citizen" title="My Reports">
      <div className="space-y-6">

        {/* Page heading and report count. */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              My Reports
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              View and track the issues you have reported.
            </p>
          </div>

          <p className="text-sm font-medium text-gray-600">
            Total Reports: {issues.length}
          </p>
        </div>

        {/* Status filters. */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter.value
                  ? "bg-green-900 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Displays a loading message while fetching issues. */}
        {loading && (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
            Loading your reports...
          </div>
        )}

        {/* Displays an error if the API request fails. */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Displays a message when the Citizen has no reports. */}
        {!loading && !error && issues.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
            <h2 className="text-lg font-semibold text-gray-800">
              No reports yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Issues you report will appear here.
            </p>
          </div>
        )}

        {/* Displays the issues matching the selected filter. */}
        {!loading && !error && issues.length > 0 && (
          <div className="space-y-4">
            {filteredIssues.length === 0 ? (
              <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
                No reports found for this status.
              </div>
            ) : (
              filteredIssues.map((issue) => (
                <div
                  key={issue.uuid}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  {/* Issue title and status. */}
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

                  {/* Issue description. */}
                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    {issue.description}
                  </p>

                  {/* Displays the uploaded issue photo. */}
                  {issue.photo_url ? (
                    <div className="mt-4">
                      <p className="mb-2 text-sm font-medium text-gray-700">
                        Uploaded Photo
                      </p>

                      <img
                        src={`${API_BASE_URL}${issue.photo_url}`}
                        alt={`Photo of ${issue.title}`}
                        className="max-h-64 w-full rounded-lg border border-gray-200 object-contain object-left"
                      />
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-gray-400">
                      No photo uploaded.
                    </p>
                  )}

                  {/* Issue priority and submission date. */}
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
              ))
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// Exports the page so App.tsx can display it.
export default MyReports;
