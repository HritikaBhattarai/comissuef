
// Defines the properties required by the PhotoUpload component.
interface PhotoUploadProps {
  photo: File | null;
  photoPreview: string;
  setPhoto: (photo: File | null) => void;
}

// Handles photo selection and displays its preview.
function PhotoUpload({
  photo,
  photoPreview,
  setPhoto,
}: PhotoUploadProps) {
  return (
    <div>
      {/* Photo upload label. */}
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Upload Photo (Optional)
      </label>

      {/* Allows the citizen to select an image. */}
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

      {/* Displays a preview when an image is selected. */}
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
  );
}

export default PhotoUpload;
