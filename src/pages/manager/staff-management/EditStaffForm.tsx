
interface EditStaffFormProps {
  editName: string;
  editEmail: string;
  setEditName: (value: string) => void;
  setEditEmail: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

const EditStaffForm = ({
  editName,
  editEmail,
  setEditName,
  setEditEmail,
  onSubmit,
  onCancel,
}: EditStaffFormProps) => {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input
        value={editName}
        onChange={(e) => setEditName(e.target.value)}
        placeholder="Staff name"
        required
        className="w-full cursor-text rounded-lg border border-gray-300 px-3 py-2 text-sm"
      />

      <input
        type="email"
        value={editEmail}
        onChange={(e) => setEditEmail(e.target.value)}
        placeholder="Staff email"
        required
        className="w-full cursor-text rounded-lg border border-gray-300 px-3 py-2 text-sm"
      />

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex cursor-pointer items-center gap-2 rounded-lg bg-green-800 px-3 py-2 text-sm text-white hover:bg-green-900"
        >
          Save
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditStaffForm;
