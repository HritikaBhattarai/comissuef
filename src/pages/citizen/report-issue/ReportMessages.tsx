
// Defines the properties required by the ReportMessages component.
interface ReportMessagesProps {
  error: string;
  success: string;
  onViewReports: () => void;
}

// Displays submission errors, success messages and the reports link.
function ReportMessages({
  error,
  success,
  onViewReports,
}: ReportMessagesProps) {
  return (
    <>
      {/* Displays an error when the report submission fails. */}
      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Displays a success message after the report is created. */}
      {success && (
        <>
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {success}
          </p>

          {/* Allows the citizen to navigate to their reports. */}
          <button
            type="button"
            onClick={onViewReports}
            className="w-full cursor-pointer rounded-lg border border-green-800 px-5 py-3 font-medium text-green-800 hover:bg-green-50"
          >
            View My Reports
          </button>
        </>
      )}
    </>
  );
}

export default ReportMessages;
