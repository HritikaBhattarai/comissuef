
// React hooks for managing state and fetching reports.
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Imports the components used to display reports.
import ReportFilters, {
  type StatusFilter,
} from "./my-reports/ReportFilters";
import ReportList from "./my-reports/ReportList";
import type { Issue } from "./my-reports/ReportCard";

// Defines the response returned by the Issues API.
interface IssuesResponse {
  message: string;
  total_issues: number;
  issues: Issue[];
}

// Base URL of the Rails backend.
const API_BASE_URL = "http://127.0.0.1:3000";

// Displays all issues reported by the logged-in Citizen.
function MyReports() {
  // Stores all reports retrieved from the backend.
  const [issues, setIssues] = useState<Issue[]>([]);

  // Stores loading and error information.
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Stores the currently selected status filter.
  const [activeFilter, setActiveFilter] =
    useState<StatusFilter>("all");

  // Retrieves the Citizen's reports from the Rails API.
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

        // Requests reports belonging to the logged-in Citizen.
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

        // Displays an error if the request fails.
        if (!response.ok) {
          throw new Error(
            data.message || "Unable to retrieve your reports."
          );
        }

        // Stores the retrieved reports.
        setIssues(data.issues || []);
      } catch (err) {
        // Stores the error message.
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

  // Returns different colors for each report status.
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

  // Formats the report creation date for display.
  const formatDate = (date: string) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Filters reports according to the selected status.
  const filteredIssues = issues.filter((issue) => {
    if (activeFilter === "all") return true;

    return issue.status === activeFilter;
  });

  return (
    <DashboardLayout role="citizen" title="My Reports">
      <div className="space-y-6">

        {/* Page heading and total report count. */}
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

        {/* Displays the report status filters. */}
        <ReportFilters
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        {/* Displays a loading message while fetching reports. */}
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

        {/* Displays the reports matching the selected filter. */}
        {!loading && !error && issues.length > 0 && (
          <ReportList
            issues={filteredIssues}
            apiBaseUrl={API_BASE_URL}
            getStatusLabel={getStatusLabel}
            getStatusStyle={getStatusStyle}
            formatDate={formatDate}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

// Exports the page for use in App.tsx.
export default MyReports;
