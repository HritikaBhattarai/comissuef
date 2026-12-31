
// Defines the available report status filters.
export type StatusFilter =
  | "all"
  | "reported"
  | "in_progress"
  | "resolved";

// Defines the properties required by the ReportFilters component.
interface ReportFiltersProps {
  activeFilter: StatusFilter;
  setActiveFilter: (filter: StatusFilter) => void;
}

// Displays buttons for filtering reports by status.
function ReportFilters({
  activeFilter,
  setActiveFilter,
}: ReportFiltersProps) {
  // Stores the available filters and their display labels.
  const filters: { label: string; value: StatusFilter }[] = [
    { label: "All Reports", value: "all" },
    { label: "Pending", value: "reported" },
    { label: "In Progress", value: "in_progress" },
    { label: "Resolved", value: "resolved" },
  ];

  return (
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
  );
}

export default ReportFilters;
