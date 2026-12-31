
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import StaffIssueList, {
  type Issue,
} from "./staff-issues/StaffIssueList";

// Defines the structure of the response received from the API.
interface IssuesResponse {
  total_issues: number;
  issues: Issue[];
  message?: string;
}

// Displays all issues assigned to the staff member.
const StaffIssues = () => {
  // Stores the issues received from the backend.
  const [issues, setIssues] = useState<Issue[]>([]);

  // Tracks whether the issues are still loading.
  const [loading, setLoading] = useState(true);

  // Stores any error returned by the API.
  const [error, setError] = useState("");

  // Stores the UUID of the issue currently being updated.
  const [updatingIssue, setUpdatingIssue] = useState("");

  // Stores success or error messages after status updates.
  const [updateMessage, setUpdateMessage] = useState("");

  // Fetches assigned issues when the page loads.
  useEffect(() => {
    // Gets the login token from browser storage.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    // Stops the request if the user is not logged in.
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

        // Converts the API response into JSON.
        const data: IssuesResponse = await response.json();

        // Displays an error if the request fails.
        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load assigned issues."
          );
        }

        // Saves the assigned issues in state.
        setIssues(data.issues || []);

      } catch (error) {
        // Stores the error message for display.
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );

      } finally {
        // Stops the loading indicator.
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  // Sends a status update for an assigned issue.
  const handleStatusUpdate = async (
    uuid: string,
    newStatus: string
  ) => {
    // Gets the login token from browser storage.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    // Stops the update if the token is missing.
    if (!token) {
      setUpdateMessage("Please log in again.");
      return;
    }

    // Finds the issue that needs to be updated.
    const currentIssue = issues.find(
      (issue) => issue.uuid === uuid
    );

    // Avoids sending an update if the status is unchanged.
    if (!currentIssue || currentIssue.status === newStatus) {
      return;
    }

    try {
      // Shows which issue is currently being updated.
      setUpdatingIssue(uuid);
      setUpdateMessage("");

      // Sends the new status to the backend.
      const response = await fetch(
        `http://127.0.0.1:3000/api/v1/staff/issues/${uuid}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      // Converts the API response into JSON.
      const data = await response.json();

      // Checks whether the backend accepted the update.
      if (!response.ok) {
        throw new Error(
          data.message ||
          data.errors?.join(", ") ||
          "Failed to update issue status."
        );
      }

      // Updates the issue status without reloading the page.
      setIssues((previousIssues) =>
        previousIssues.map((issue) =>
          issue.uuid === uuid
            ? { ...issue, status: data.issue.status }
            : issue
        )
      );

      setUpdateMessage("Issue status updated successfully.");

    } catch (error) {
      // Displays an error if the update fails.
      setUpdateMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );

    } finally {
      // Allows another status update.
      setUpdatingIssue("");
    }
  };

  // Converts backend status values into readable labels.
  const getStatusLabel = (status: string) => {
    if (status === "reported") return "Pending";
    if (status === "in_progress") return "In Progress";
    if (status === "resolved") return "Resolved";

    return status;
  };

  // Returns the appropriate background color for each status.
  const getStatusStyle = (status: string) => {
    if (status === "resolved") {
      return "bg-green-100 text-green-800";
    }

    if (status === "in_progress") {
      return "bg-blue-100 text-blue-800";
    }

    return "bg-yellow-100 text-yellow-800";
  };

  // Returns the appropriate background color for each priority.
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
      {/* Displays the page heading and description. */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          My Assigned Issues
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View and manage the community issues assigned to you.
        </p>
      </div>

      {/* Displays messages and the assigned issue list. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Displays success or error messages after updates. */}
        {updateMessage && (
          <p className="border-b border-gray-100 px-5 py-3 text-sm text-green-700">
            {updateMessage}
          </p>
        )}

        {/* Shows different content based on the current page state. */}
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
          // Uses StaffIssueList to display all assigned issues.
          <StaffIssueList
            issues={issues}
            updatingIssue={updatingIssue}
            onStatusChange={handleStatusUpdate}
            getStatusLabel={getStatusLabel}
            getStatusStyle={getStatusStyle}
            getPriorityStyle={getPriorityStyle}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

// Exports the page so App.tsx can use it.
export default StaffIssues;
