
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Displays the Department Manager Dashboard.
const ManagerDashboard = () => {

  // Temporary department statistics for the dashboard design.
  // We will replace these values with actual Rails API data later.
  const statistics = [
    { title: "Total Issues", value: "28", color: "text-green-800" },
    { title: "Unassigned", value: "6", color: "text-red-600" },
    { title: "In Progress", value: "12", color: "text-blue-600" },
    { title: "Resolved", value: "10", color: "text-emerald-600" },
  ];

  // Temporary issue records belonging to the manager's department.
  const departmentIssues = [
    {
      title: "Water leakage near Lagankhel",
      category: "Water Supply",
      location: "Near Lagankhel",
      priority: "High",
      assignedTo: "Water Department Staff",
      status: "In Progress",
    },
    {
      title: "Damaged water pipeline",
      category: "Water Supply",
      location: "Near Patan",
      priority: "Medium",
      assignedTo: "Unassigned",
      status: "Pending",
    },
    {
      title: "Low water pressure",
      category: "Water Supply",
      location: "Near Jawalakhel",
      priority: "Low",
      assignedTo: "Water Department Staff",
      status: "Resolved",
    },
  ];

  // Temporary staff information for the department.
  const departmentStaff = [
    { name: "Water Department Staff", assigned: 8, completed: 5 },
    { name: "Staff Member 2", assigned: 6, completed: 3 },
    { name: "Staff Member 3", assigned: 4, completed: 2 },
  ];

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
    if (priority === "High") {
      return "bg-red-100 text-red-700";
    }

    if (priority === "Medium") {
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

      {/* Displays department issue statistics. */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            {/* Displays the statistic title. */}
            <p className="text-sm font-medium text-gray-500">
              {item.title}
            </p>

            {/* Displays the statistic value. */}
            <h2 className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Displays department issues and their assignments. */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Displays the issues section heading. */}
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Department Issues
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Review reported issues and check their staff assignments.
          </p>
        </div>

        {/* Displays each department issue. */}
        <div className="divide-y divide-gray-100">
          {departmentIssues.map((issue, index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-4 p-5 xl:flex-row xl:items-center"
            >
              {/* Displays issue title and location. */}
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
                {issue.priority}
              </span>

              {/* Displays the assigned staff member. */}
              <p className="text-sm text-gray-600">
                {issue.assignedTo}
              </p>

              {/* Displays issue status. */}
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(issue.status)}`}
              >
                {issue.status}
              </span>

              {/* Opens the department issues page. */}
              <a
                href="/manager/issues"
                className="text-sm font-semibold text-green-800 hover:underline"
              >
                Manage
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Displays staff workload information. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Staff section heading. */}
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Department Staff
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Overview of assigned and completed work.
          </p>
        </div>

        {/* Displays each staff member's workload. */}
        <div className="divide-y divide-gray-100">
          {departmentStaff.map((staff) => (
            <div
              key={staff.name}
              className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center"
            >
              {/* Displays the staff member's name. */}
              <p className="font-medium text-gray-800">
                {staff.name}
              </p>

              {/* Displays assigned and completed issue counts. */}
              <p className="text-sm text-gray-500">
                {staff.assigned} assigned · {staff.completed} completed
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
