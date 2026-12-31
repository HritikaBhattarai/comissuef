
// Defines the structure of an issue returned by the Manager API.
export interface ManagerIssue {
  uuid: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
  priority: string;
  assigned_staff_id: number | null;
  created_at: string;
}

// Defines the structure of department staff returned by the Manager API.
export interface DepartmentStaff {
  id: number;
  name: string;
  email: string;
  active: boolean;
  assigned_issues: number;
  completed_issues: number;
}
