
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Defines the structure of an issue returned by the API.
interface DepartmentIssue {
  uuid: string;
  title: string;
  category: string;
  location: string;
  priority: string;
  status: string;
  assigned_staff_id: number | null;
}

// Defines the structure of a staff member returned by the API.
interface DepartmentStaff {
  id: number;
  name: string;
  assigned_issues: number;
  completed_issues: number;
}

// Displays the Department Manager Dashboard.
const ManagerDashboard = () => {

  // Stores the department issues received from the backend.
  const [departmentIssues, setDepartmentIssues] =
    useState<DepartmentIssue[]>([]);

  // Stores the department staff received from the backend.
  const [departmentStaff, setDepartmentStaff] =
    useState<DepartmentStaff[]>([]);

  // Tracks whether dashboard data is still loading.
  const [loading, setLoading] = useState(true);

  // Stores any API error message.
  const [error, setError] = useState("");

  // Fetches department issues and staff when the dashboard loads.
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Retrieves the logged-in manager's token.
        const token =
          localStorage.getItem("token") ||
          sessionStorage.getItem("token");

        // Checks whether a login token is available.
        if (!token) {
          throw new Error("Authentication token not found. Please log in again.");
        }

        // Sends both API requests using the manager's token.
        const [issuesResponse, staffResponse] = await Promise.all([
          fetch("http://127.0.0.1:3000/api/v1/manager/issues", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          fetch("http://127.0.0.1:3000/api/v1/manager/staff", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        // Checks whether both API requests were successful.
        if (!issuesResponse.ok || !staffResponse.ok) {
          throw new Error("Unable to retrieve department dashboard data.");
        }

        // Converts the API responses into JavaScript objects.
        const issuesData = await issuesResponse.json();
        const staffData = await staffResponse.json();

        // Stores the real department issues and staff.
        setDepartmentIssues(issuesData.issues || []);
        setDepartmentStaff(staffData.staff || []);

      } catch (error) {
        // Displays an error if something goes wrong.
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        // Stops the loading message after the requests finish.
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculates dashboard statistics from the actual issue records.
  const statistics = [
    {
      title: "Total Issues",
      value: departmentIssues.length,
      color: "text-green-800",
    },
    {
      title: "Unassigned",
      value: departmentIssues.filter(
        (issue) => issue.assigned_staff_id === null
      ).length,
      color: "text-red-600",
    },
    {
      title: "In Progress",
      value: departmentIssues.filter(
        (issue) => issue.status === "in_progress"
      ).length,
      color: "text-blue-600",
    },
    {
      title: "Resolved",
      value: departmentIssues.filter(
        (issue) => issue.status === "resolved"
      ).length,
      color: "text-emerald-600",
    },
  ];

  // Returns the staff member's name using their ID.
  const getAssignedStaff = (staffId: number | null) => {
    if (staffId === null) {
      return "Unassigned";
    }

    const staff = departmentStaff.find(
      (member) => member.id === staffId
    );

    return staff ? staff.name : "Unassigned";
  };

  // Converts API status values into readable labels.
  const formatStatus = (status: string) => {
    if (status === "in_progress") {
      return "In Progress";
    }

    if (status === "resolved") {
      return "Resolved";
    }

    return "Reported";
  };

  // Returns a background color based on the issue status.
  const getStatusStyle = (status: string) => {
    if (status === "Resolved") {
      return "bg-green-100 text-green-800";
    }

    if (status === "In Progress") {
      return "bg-blue-100 text-blue-800";
    }

    return "bg-yellow-100 text-yellow-800";
  };

  // Returns a background color based on issue priority.
  const getPriorityStyle = (priority: string) => {
    if (priority.toLowerCase() === "high" ||
        priority.toLowerCase() === "urgent") {
      return "bg-red-100 text-red-700";
    }

    if (priority.toLowerCase() === "medium") {
      return "bg-orange-100 text-orange-700";
    }

    return "bg-gray-100 text-gray-700";
  };

  return (
    // Uses the shared layout with the manager navigation menu.
    <DashboardLayout role="department_manager" title="Manager Dashboard">

      {/* Displays the welcome message and page description. */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Department Overview
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Monitor department issues, staff assignments and resolution progress.
        </p>
      </div>

      {/* Displays a loading message while API data is retrieved. */}
      {loading && (
        <p className="mb-6 text-sm text-gray-500">
          Loading department dashboard...
        </p>
      )}

      {/* Displays an error if an API request fails. */}
      {error && (
        <p className="mb-6 rounded-lg bg-red-100 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Displays department issue statistics. */}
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

      {/* Displays department issues and their assignments. */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Department Issues
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Review reported issues and check their staff assignments.
          </p>
        </div>

        <div className="divide-y divide-gray-100">

          {!loading && departmentIssues.length === 0 && !error && (
            <p className="p-5 text-sm text-gray-500">
              No department issues found.
            </p>
          )}

          {departmentIssues.map((issue) => (
            <div
              key={issue.uuid}
              className="flex flex-col justify-between gap-4 p-5 xl:flex-row xl:items-center"
            >
              <div className="flex-1">
                <h3 className="font-medium text-gray-800">
                  {issue.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {issue.category} · {issue.location}
                </p>
              </div>

              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(issue.priority)}`}
              >
                {issue.priority}
              </span>

              <p className="text-sm text-gray-600">
                {getAssignedStaff(issue.assigned_staff_id)}
              </p>

              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(formatStatus(issue.status))}`}
              >
                {formatStatus(issue.status)}
              </span>

              <a
                href="/manager/issues"
                className="cursor-pointer text-sm font-semibold text-green-800 hover:underline"
              >
                Manage
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Displays staff workload information. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Department Staff
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Overview of assigned and completed work.
          </p>
        </div>

        <div className="divide-y divide-gray-100">

          {!loading && departmentStaff.length === 0 && !error && (
            <p className="p-5 text-sm text-gray-500">
              No department staff found.
            </p>
          )}

          {departmentStaff.map((staff) => (
            <div
              key={staff.id}
              className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center"
            >
              <p className="font-medium text-gray-800">
                {staff.name}
              </p>

              <p className="text-sm text-gray-500">
                {staff.assigned_issues} assigned · {staff.completed_issues} completed
              </p>
            </div>
          ))}
        </div>
      </div>

    </DashboardLayout>
  );
};

// Exports the component so App.tsx can use it.
export default ManagerDashboard;
