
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

  // Tracks which issue is currently being updated.
  const [updatingIssue, setUpdatingIssue] = useState("");

  // Stores messages related to status updates.
  const [updateMessage, setUpdateMessage] = useState("");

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

  // Updates the status of an assigned issue.
  const handleStatusUpdate = async (
    uuid: string,
    newStatus: string
  ) => {

    // Gets the login token from browser storage.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    // Stops if the token is missing.
    if (!token) {
      setUpdateMessage("Please log in again.");
      return;
    }

    // Finds the current issue before updating.
    const currentIssue = issues.find(
      (issue) => issue.uuid === uuid
    );

    // Stops if the selected status is unchanged.
    if (!currentIssue || currentIssue.status === newStatus) {
      return;
    }

    try {
      // Tracks the issue being updated.
      setUpdatingIssue(uuid);
      setUpdateMessage("");

      // Sends the new status to the Rails API.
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

      // Converts the response into JSON.
      const data = await response.json();

      // Checks whether the update was successful.
      if (!response.ok) {
        throw new Error(
          data.message ||
          data.errors?.join(", ") ||
          "Failed to update issue status."
        );
      }

      // Updates the issue status on the page.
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

        {/* Displays status update messages. */}
        {updateMessage && (
          <p className="border-b border-gray-100 px-5 py-3 text-sm text-green-700">
            {updateMessage}
          </p>
        )}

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

                {/* Issue priority and current status. */}
                <div className="mt-4 flex flex-wrap items-center gap-3">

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

                {/* Allows staff to update the issue status. */}
                <div className="mt-5">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Update Issue Status
                  </label>

                  <select
                    value={issue.status}
                    onChange={(event) =>
                      handleStatusUpdate(
                        issue.uuid,
                        event.target.value
                      )
                    }
                    disabled={updatingIssue === issue.uuid}
                    className="w-full max-w-xs rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-green-700 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="reported">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>

                  {updatingIssue === issue.uuid && (
                    <p className="mt-2 text-xs text-gray-500">
                      Updating status...
                    </p>
                  )}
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
