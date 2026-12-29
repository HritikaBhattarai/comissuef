
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Backend API address.
const API_BASE_URL = "http://127.0.0.1:3000";

function ReportIssue() {
  // Stores the issue form information.
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  // Stores the selected photo.
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");

  // Controls form submission messages.
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Creates a preview when the user selects a photo.
  useEffect(() => {
    if (!photo) {
      setPhotoPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(photo);
    setPhotoPreview(imageUrl);

    // Removes the temporary preview URL when it is no longer needed.
    return () => URL.revokeObjectURL(imageUrl);
  }, [photo]);

  // Sends the issue information to the Rails API.
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    // FormData allows us to send both text and an image file.
    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("location", location);

    // Adds the photo only if the user selected one.
    if (photo) {
      formData.append("photo", photo);
    }

    // Gets the citizen's saved login token.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/issues`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await response.json();

      // Shows an error if the backend rejects the request.
      if (!response.ok) {
        throw new Error(
          data.message || data.errors?.join(", ") || "Failed to report issue."
        );
      }

      // Shows a success message after the issue is created.
      setSuccess("Your issue has been reported successfully!");

      // Clears the form after successful submission.
      setTitle("");
      setDescription("");
      setCategory("");
      setLocation("");
      setPhoto(null);
    } catch (err) {
      // Displays the error message.
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="citizen" title="Report an Issue">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Report a Community Issue
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Provide the details below to report a problem in your community.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          {/* Issue title */}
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

          {/* Issue description */}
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

          {/* Issue category */}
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

          {/* Issue location */}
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

   {/* Optional photo upload */}
<div>
  <label className="mb-2 block text-sm font-medium text-gray-700">
    Upload Photo (Optional)
  </label>

  <div className="rounded-lg border border-gray-300 bg-white p-3">
    <input
      type="file"
      accept="image/*"
      onChange={(e) => setPhoto(e.target.files?.[0] || null)}
      className="w-full cursor-pointer text-sm text-gray-700
        file:mr-4 file:cursor-pointer
        file:rounded-md file:border
        file:border-gray-300 file:bg-gray-100
        file:px-4 file:py-2
        file:text-sm file:font-medium
        file:text-gray-700
        hover:file:bg-gray-200"
    />
  </div>

  {/* Displays the selected photo preview. */}
  {photoPreview && (
    <div className="mt-4">
      <p className="mb-2 text-sm font-medium text-gray-700">
        Selected Photo
      </p>

      <img
        src={photoPreview}
        alt="Selected issue"
        className="max-h-64 rounded-lg border border-gray-200 object-contain"
      />
    </div>
  )}
</div>

          {/* Error and success messages */}
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Issue"}
          </button>

          {/* Link to the citizen's reports */}
          {success && (
            <button
              type="button"
              onClick={() => {
                window.location.href = "/citizen/issues";
              }}
              className="w-full cursor-pointer rounded-lg border border-green-800 px-5 py-3 font-medium text-green-800 hover:bg-green-50"
            >
              View My Reports
            </button>
          )}
        </form>
      </div>
    </DashboardLayout>
  );
}

export default ReportIssue;
