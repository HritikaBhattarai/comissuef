
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import type {
  ManagerIssue,
  DepartmentStaff,
} from "../../types/ManagerTypes";

import IssueList from "./manager-issues/IssueList";

// Displays and manages issues belonging to the Manager's department.
const ManagerIssues = () => {
  // Stores department issues and staff.
  const [issues, setIssues] = useState<ManagerIssue[]>([]);
  const [staff, setStaff] = useState<DepartmentStaff[]>([]);

  // Tracks loading and error messages.
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Stores the selected staff member for each issue.
  const [selectedStaff, setSelectedStaff] = useState<
    Record<string, string>
  >({});

  // Retrieves the manager's authentication token.
  const getToken = () => {
    return (
      localStorage.getItem("token") ||
      sessionStorage.getItem("token")
    );
  };

  // Fetches department issues and staff from the backend.
  const fetchData = async () => {
    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in again.");
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [issuesResponse, staffResponse] = await Promise.all([
        fetch("http://127.0.0.1:3000/api/v1/manager/issues", {
          headers,
        }),
        fetch("http://127.0.0.1:3000/api/v1/manager/staff", {
          headers,
        }),
      ]);

      if (!issuesResponse.ok || !staffResponse.ok) {
        throw new Error("Unable to load department information.");
      }

      const issuesData = await issuesResponse.json();
      const staffData = await staffResponse.json();

      setIssues(issuesData.issues || []);
      setStaff(staffData.staff || []);

      // Sets the current staff assignment for each issue.
      const assignments: Record<string, string> = {};

      (issuesData.issues || []).forEach((issue: ManagerIssue) => {
        assignments[issue.uuid] =
          issue.assigned_staff_id?.toString() || "";
      });

      setSelectedStaff(assignments);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Loads department data when the page opens.
  useEffect(() => {
    fetchData();
  }, []);

  // Updates the selected staff member for an issue.
  const handleStaffChange = (issueUuid: string, staffId: string) => {
    setSelectedStaff((previous) => ({
      ...previous,
      [issueUuid]: staffId,
    }));
  };

  // Assigns or reassigns a staff member to an issue.
  const handleAssignStaff = async (issueUuid: string) => {
    try {
      const token = getToken();
      const staffId = selectedStaff[issueUuid];

      if (!token) {
        throw new Error("Please log in again.");
      }

      if (!staffId) {
        setError("Please select a staff member.");
        return;
      }

      const response = await fetch(
        `http://127.0.0.1:3000/api/v1/manager/issues/${issueUuid}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            assigned_staff_id: Number(staffId),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Staff assignment failed.");
      }

      setError("");
      await fetchData();

      alert("Staff assigned successfully!");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to assign staff."
      );
    }
  };

  // Updates the status of an issue.
  const handleStatusUpdate = async (
    issueUuid: string,
    newStatus: string
  ) => {
    try {
      const token = getToken();

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(
        `http://127.0.0.1:3000/api/v1/manager/issues/${issueUuid}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed.");
      }

      // Updates the issue status immediately in the frontend.
      setIssues((previousIssues) =>
        previousIssues.map((issue) =>
          issue.uuid === issueUuid
            ? { ...issue, status: newStatus }
            : issue
        )
      );

      setError("");
      alert("Issue status updated successfully!");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to update issue status."
      );
    }
  };

  // Converts backend status values into readable labels.
  const formatStatus = (status: string) => {
    if (status === "in_progress") return "In Progress";
    if (status === "resolved") return "Resolved";
    return "Reported";
  };

  // Returns the appropriate color for an issue status.
  const getStatusStyle = (status: string) => {
    if (status === "resolved") {
      return "bg-green-100 text-green-800";
    }

    if (status === "in_progress") {
      return "bg-blue-100 text-blue-800";
    }

    return "bg-yellow-100 text-yellow-800";
  };

  // Returns the appropriate color for issue priority.
  const getPriorityStyle = (priority: string) => {
    if (priority === "high" || priority === "urgent") {
      return "bg-red-100 text-red-700";
    }

    if (priority === "medium") {
      return "bg-orange-100 text-orange-700";
    }

    return "bg-gray-100 text-gray-700";
  };

  return (
    <DashboardLayout
      role="department_manager"
      title="Department Issues"
    >
      {/* Page heading. */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Department Issues
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Review issues, assign staff and manage resolution progress.
        </p>
      </div>

      {/* Loading message. */}
      {loading && (
        <p className="mb-5 text-sm text-gray-500">
          Loading department issues...
        </p>
      )}

      {/* Error message. */}
      {error && (
        <p className="mb-5 rounded-lg bg-red-100 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Displays the department issue list. */}
      {!loading && issues.length === 0 && !error ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-500">
          No department issues found.
        </div>
      ) : (
        <IssueList
          issues={issues}
          staff={staff}
          selectedStaff={selectedStaff}
          onStaffChange={handleStaffChange}
          onAssign={handleAssignStaff}
          onStatusChange={handleStatusUpdate}
          formatStatus={formatStatus}
          getStatusStyle={getStatusStyle}
          getPriorityStyle={getPriorityStyle}
        />
      )}
    </DashboardLayout>
  );
};

// Exports the page for use in App.tsx.
export default ManagerIssues;
