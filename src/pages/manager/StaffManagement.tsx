
import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import type { DepartmentStaff } from "../../types/DepartmentStaff";
import AddStaffForm from "./staff-management/AddStaffForm";
import StaffList from "./staff-management/StaffList";

const API_URL = "http://127.0.0.1:3000/api/v1/manager/staff";

const StaffManagement = () => {
  const [staff, setStaff] = useState<DepartmentStaff[]>([]);

  // New staff form.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Edit staff form.
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Gets the manager's login token.
  const getToken = () =>
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  // Sends requests to the Manager Staff API.
  const sendRequest = async (
    url: string,
    method = "GET",
    body?: object
  ) => {
    const token = getToken();

    if (!token) {
      throw new Error("Please log in again.");
    }

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.errors?.join(", ") ||
        data.message ||
        "Something went wrong."
      );
    }

    return data;
  };

  // Retrieves the department staff list.
  const fetchStaff = async () => {
    try {
      const data = await sendRequest(API_URL);
      setStaff(data.staff || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load staff."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // Adds a new staff member.
  const handleAddStaff = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setSubmitting(true);

    try {
      await sendRequest(API_URL, "POST", {
        name,
        email,
        password,
      });

      setName("");
      setEmail("");
      setPassword("");
      setMessage("Staff member added successfully!");
      await fetchStaff();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to add staff."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Opens the edit form for a staff member.
  const handleEdit = (member: DepartmentStaff) => {
    setEditingId(member.id);
    setEditName(member.name);
    setEditEmail(member.email);
    setMessage("");
    setError("");
  };

  // Saves the updated staff details.
  const handleUpdate = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (editingId === null) return;

    setMessage("");
    setError("");

    try {
      await sendRequest(`${API_URL}/${editingId}`, "PATCH", {
        name: editName,
        email: editEmail,
      });

      setEditingId(null);
      setMessage("Staff member updated successfully!");
      await fetchStaff();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update staff."
      );
    }
  };

  // Activates or deactivates a staff account.
  const handleToggleStatus = async (member: DepartmentStaff) => {
    const action = member.active ? "deactivate" : "reactivate";

    if (!window.confirm(`Are you sure you want to ${action} ${member.name}?`)) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await sendRequest(`${API_URL}/${member.id}`, "PATCH", {
        active: !member.active,
      });

      setMessage(`Staff member ${action}d successfully!`);
      await fetchStaff();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : `Unable to ${action} staff.`
      );
    }
  };

  return (
    <DashboardLayout role="department_manager" title="Staff Management">
      {/* Page heading. */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Staff Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage staff members in your department.
        </p>
      </div>

      {/* Total staff count. */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-green-50 p-3 text-green-800">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Staff Members</p>
            <h2 className="text-2xl font-bold text-gray-900">
              {staff.length}
            </h2>
          </div>
        </div>
      </div>

      {/* Add staff component. */}
      <AddStaffForm
        name={name}
        email={email}
        password={password}
        submitting={submitting}
        setName={setName}
        setEmail={setEmail}
        setPassword={setPassword}
        onSubmit={handleAddStaff}
      />

      {/* Success and error messages. */}
      {message && (
        <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">
          {message}
        </p>
      )}

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Staff list component. */}
      <StaffList
        staff={staff}
        loading={loading}
        editingId={editingId}
        editName={editName}
        editEmail={editEmail}
        setEditName={setEditName}
        setEditEmail={setEditEmail}
        onEdit={handleEdit}
        onUpdate={handleUpdate}
        onCancel={() => setEditingId(null)}
        onToggleStatus={handleToggleStatus}
      />
    </DashboardLayout>
  );
};

export default StaffManagement;
