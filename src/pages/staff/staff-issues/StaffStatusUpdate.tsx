
interface StaffStatusUpdateProps {
  status: string;
  updating: boolean;
  onStatusChange: (newStatus: string) => void;
}

// Allows staff to update the status of an assigned issue.
const StaffStatusUpdate = ({
  status,
  updating,
  onStatusChange,
}: StaffStatusUpdateProps) => {
  return (
    <div className="mt-5">
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Update Issue Status
      </label>

      <select
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
        disabled={updating}
        className="w-full max-w-xs cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-green-700 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="reported">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="resolved">Resolved</option>
      </select>

      {updating && (
        <p className="mt-2 text-xs text-gray-500">
          Updating status...
        </p>
      )}
    </div>
  );
};

export default StaffStatusUpdate;
