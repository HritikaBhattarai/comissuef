
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";

// Imports the components used by the report form.
import IssueForm from "./report-issue/IssueForm";
import ReportMessages from "./report-issue/ReportMessages";

// Backend API address.
const API_BASE_URL = "http://127.0.0.1:3000";

// Displays the page where citizens can report community issues.
function ReportIssue() {
  // Stores the issue form information.
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  // Stores the selected photo and its preview.
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");

  // Controls form submission messages.
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Creates a temporary preview when a photo is selected.
  useEffect(() => {
    if (!photo) {
      setPhotoPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(photo);
    setPhotoPreview(imageUrl);

    // Releases the temporary image URL when it is no longer needed.
    return () => URL.revokeObjectURL(imageUrl);
  }, [photo]);

  // Sends the issue information to the Rails API.
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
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

    // Adds the photo only if the citizen selected one.
    if (photo) {
      formData.append("photo", photo);
    }

    // Gets the citizen's saved login token.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    try {
      // Sends the report to the Rails backend.
      const response = await fetch(
        `${API_BASE_URL}/api/v1/issues`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          body: formData,
        }
      );

      // Converts the API response into JSON.
      const data = await response.json();

      // Displays an error if the backend rejects the request.
      if (!response.ok) {
        throw new Error(
          data.message ||
            data.errors?.join(", ") ||
            "Failed to report issue."
        );
      }

      // Displays a success message after the issue is created.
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
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="citizen" title="Report an Issue">
      <div className="mx-auto max-w-3xl">

        {/* Page heading and description. */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Report a Community Issue
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Provide the details below to report a problem in your community.
          </p>
        </div>

        {/* Displays the issue form and its submission messages. */}
        <IssueForm
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          category={category}
          setCategory={setCategory}
          location={location}
          setLocation={setLocation}
          photo={photo}
          setPhoto={setPhoto}
          photoPreview={photoPreview}
          loading={loading}
          onSubmit={handleSubmit}
        >
          <ReportMessages
            error={error}
            success={success}
            onViewReports={() => {
              window.location.href = "/citizen/issues";
            }}
          />
        </IssueForm>
      </div>
    </DashboardLayout>
  );
}

export default ReportIssue;
