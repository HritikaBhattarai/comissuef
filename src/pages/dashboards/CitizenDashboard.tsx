
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Displays the Citizen Dashboard.
const CitizenDashboard = () => {

  // Temporary statistics for the dashboard and later be replaced by real data.
 
  const statistics = [
    { title: "Total Reports", value: "12", color: "text-green-800" },
    { title: "Pending", value: "4", color: "text-yellow-600" },
    { title: "In Progress", value: "5", color: "text-blue-600" },
    { title: "Resolved", value: "3", color: "text-emerald-600" },
  ];

  // Temporary issue data to display in the recent reports section.
  // Actual reports will come from the Rails API later.
  const recentIssues = [
    {
      title: "Damaged road near my house",
      category: "Roads",
      location: "Near Patan",
      status: "In Progress",
    },
    {
      title: "Water leakage near my house",
      category: "Water Supply",
      location: "Near Lagankhel",
      status: "Pending",
    },
    {
      title: "Street light not working",
      category: "Electricity",
      location: "Near Jawalakhel",
      status: "Resolved",
    },
  ];

  // Returns a different background color for each issue status.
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
    // Uses the common layout with the citizen navigation menu.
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

        {/* Opens the report issue page. */}
        <a
          href="/citizen/report"
          className="inline-flex items-center justify-center rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-900"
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

      {/* Displays the recently reported issues section. */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Recent reports heading. */}
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Reports
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track the latest updates on your reported issues.
            </p>
          </div>

          {/* Opens the complete list of citizen reports. */}
          <a
            href="/citizen/issues"
            className="text-sm font-semibold text-green-800 hover:underline"
          >
            View All
          </a>
        </div>

        {/* Displays the list of recent issues. */}
        <div className="divide-y divide-gray-100">
          {recentIssues.map((issue, index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              {/* Displays the issue title and details. */}
              <div>
                <h3 className="font-medium text-gray-800">
                  {issue.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {issue.category} · {issue.location}
                </p>
              </div>

              {/* Displays the current issue status. */}
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(issue.status)}`}
              >
                {issue.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </DashboardLayout>
  );
};

export default CitizenDashboard;
