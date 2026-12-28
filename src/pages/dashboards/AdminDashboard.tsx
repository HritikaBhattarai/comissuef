
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Displays the Admin Dashboard.
const AdminDashboard = () => {

  // Temporary platform statistics for the dashboard design.
  // We will replace these values with actual Rails API data later.
  const statistics = [
    { title: "Total Users", value: "250", color: "text-green-800" },
    { title: "Total Issues", value: "180", color: "text-blue-600" },
    { title: "Pending Issues", value: "45", color: "text-yellow-600" },
    { title: "Resolved Issues", value: "135", color: "text-emerald-600" },
  ];

  // Temporary issue records from different departments.
  const recentIssues = [
    {
      title: "Damaged road near Patan",
      category: "Roads",
      department: "Road Department",
      status: "In Progress",
    },
    {
      title: "Water leakage near Lagankhel",
      category: "Water Supply",
      department: "Water Department",
      status: "Pending",
    },
    {
      title: "Street light not working",
      category: "Electricity",
      department: "Electricity Department",
      status: "Resolved",
    },
  ];

  // Temporary department information for the overview section.
  const departments = [
    { name: "Road Department", issues: 65 },
    { name: "Water Department", issues: 50 },
    { name: "Electricity Department", issues: 35 },
    { name: "Sanitation Department", issues: 30 },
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

  return (
    // Uses the shared layout with the admin navigation menu.
    <DashboardLayout role="admin" title="Admin Dashboard">

      {/* Displays the welcome message and page description. */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Platform Overview
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Monitor users, departments and community issues across the platform.
        </p>
      </div>

      {/* Displays overall platform statistics. */}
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

      {/* Displays recent issues reported across all departments. */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Recent issues section heading. */}
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Reported Issues
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Monitor the latest reports submitted by citizens.
          </p>
        </div>

        {/* Displays the recent issue records. */}
        <div className="divide-y divide-gray-100">
          {recentIssues.map((issue, index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              {/* Displays issue title and category. */}
              <div className="flex-1">
                <h3 className="font-medium text-gray-800">
                  {issue.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {issue.category} · {issue.department}
                </p>
              </div>

              {/* Displays the current issue status. */}
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(issue.status)}`}
              >
                {issue.status}
              </span>

              {/* Opens the complete issue management page. */}
              <a
                href="/admin/issues"
                className="text-sm font-semibold text-green-800 hover:underline"
              >
                View Issue
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Displays the departments and their reported issue counts. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Department overview heading. */}
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Department Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View the number of issues handled by each department.
          </p>
        </div>

        {/* Displays each department. */}
        <div className="divide-y divide-gray-100">
          {departments.map((department) => (
            <div
              key={department.name}
              className="flex items-center justify-between gap-3 p-5"
            >
              {/* Displays the department name. */}
              <p className="font-medium text-gray-800">
                {department.name}
              </p>

              {/* Displays the department's issue count. */}
              <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-800">
                {department.issues} Issues
              </span>
            </div>
          ))}
        </div>
      </div>

    </DashboardLayout>
  );
};

// Exports the component so App.tsx can use it.
export default AdminDashboard;
