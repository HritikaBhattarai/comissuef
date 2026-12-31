
// Imports the photo upload component.
import PhotoUpload from "./PhotoUpload";

// Defines the properties required by the IssueForm component.
interface IssueFormProps {
  title: string;
  setTitle: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  photo: File | null;
  setPhoto: (photo: File | null) => void;
  photoPreview: string;
  loading: boolean;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  children?: React.ReactNode;
}

// Displays the form used by citizens to report community issues.
function IssueForm({
  title,
  setTitle,
  description,
  setDescription,
  category,
  setCategory,
  location,
  setLocation,
  photo,
  setPhoto,
  photoPreview,
  loading,
  onSubmit,
  children,
}: IssueFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      {/* Issue title field. */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Issue Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Example: Water leakage near my house"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-700"
        />
      </div>

      {/* Issue description field. */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Description
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the issue in detail..."
          rows={4}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-700"
        />
      </div>

      {/* Issue category selection. */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Category
        </label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-700"
        >
          <option value="">Select a category</option>
          <option value="Roads">Roads</option>
          <option value="Water Supply">Water Supply</option>
          <option value="Waste Management">Waste Management</option>
          <option value="Streetlights">Streetlights</option>
          <option value="Drainage">Drainage</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Issue location field. */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Location
        </label>

        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Example: Near Lagankhel, Lalitpur"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-700"
        />
      </div>

      {/* Photo upload and preview. */}
      <PhotoUpload
        photo={photo}
        photoPreview={photoPreview}
        setPhoto={setPhoto}
      />

      {/* Displays success or error messages supplied by the parent. */}
      {children}

      {/* Submits the issue report. */}
      <button
        type="submit"
        disabled={loading}
        className="w-full cursor-pointer rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit Issue"}
      </button>
    </form>
  );
}

export default IssueForm;
