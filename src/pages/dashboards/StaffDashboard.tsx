
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Displays the Department Staff Dashboard.
const StaffDashboard = () => {

  // Temporary statistics for the dashboard design.
  // We will replace these values with actual API data later.
  const statistics = [
    { title: "Assigned Issues", value: "12", color: "text-green-800" },
    { title: "Pending", value: "4", color: "text-yellow-600" },
    { title: "In Progress", value: "5", color: "text-blue-600" },
    { title: "Resolved", value: "3", color: "text-emerald-600" },
  ];

  // Temporary issue records for displaying assigned work.
  const assignedIssues = [
    {
      title: "Damaged road near Patan",
      category: "Roads",
      location: "Near Patan",
      priority: "High",
      status: "In Progress",
    },
    {
      title: "Water leakage near Lagankhel",
      category: "Water Supply",
      location: "Near Lagankhel",
      priority: "Medium",
      status: "Pending",
    },
    {
      title: "Street light not working",
      category: "Electricity",
      location: "Near Jawalakhel",
      priority: "Low",
      status: "Resolved",
    },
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

        {/* Displays each assigned issue. */}
        <div className="divide-y divide-gray-100">
          {assignedIssues.map((issue, index) => (
            <div
              key={index}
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
                {issue.status}
              </span>

              {/* Opens the staff issues page. */}
              <a
                href="/staff/issues"
                className="text-sm font-semibold text-green-800 hover:underline"
              >
                View Issue
              </a>
            </div>
          ))}
        </div>
      </div>

    </DashboardLayout>
  );
};

// Exports the component so App.tsx can import it.
export default StaffDashboard;
