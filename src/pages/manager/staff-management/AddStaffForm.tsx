
interface AddStaffFormProps {
  name: string;
  email: string;
  password: string;
  submitting: boolean;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

const AddStaffForm = ({
  name,
  email,
  password,
  submitting,
  setName,
  setEmail,
  setPassword,
  onSubmit,
}: AddStaffFormProps) => {
  return (
    <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-semibold text-gray-900">
        Add New Staff
      </h2>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter staff name"
            required
            className="w-full cursor-text rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-1 focus:ring-green-700"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter staff email"
            required
            className="w-full cursor-text rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-1 focus:ring-green-700"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create staff password"
            required
            className="w-full cursor-text rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-1 focus:ring-green-700"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="cursor-pointer rounded-lg bg-green-800 px-6 py-3 font-medium text-white transition-colors hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Adding Staff..." : "Add Staff Member"}
        </button>
      </form>
    </div>
  );
};

export default AddStaffForm;
