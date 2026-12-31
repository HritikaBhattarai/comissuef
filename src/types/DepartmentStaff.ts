// Defines the information for each department staff member.
export interface DepartmentStaff {
  id: number;
  name: string;
  email: string;
  active: boolean;
  assigned_issues: number;
  completed_issues: number;
}