
import {
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  Users,
  Building2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { UserRole } from "../../types/UserRole";

// Defines the properties accepted by the Sidebar component.
interface SidebarProps {
  role: UserRole;
  isOpen: boolean;
  onClose: () => void;
}

// Defines the structure of each navigation item.
interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

// Stores different navigation links for each user role.
const menuItems: Record<UserRole, MenuItem[]> = {
  citizen: [
    {
      label: "Dashboard",
      path: "/citizen/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Reports",
      path: "/citizen/issues",
      icon: ClipboardList,
    },
    {
      label: "Report an Issue",
      path: "/citizen/report",
      icon: PlusCircle,
    },
  ],

  department_staff: [
    {
      label: "Dashboard",
      path: "/staff/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Assigned Issues",
      path: "/staff/issues",
      icon: ClipboardList,
    },
  ],

  department_manager: [
    {
      label: "Dashboard",
      path: "/manager/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Department Issues",
      path: "/manager/issues",
      icon: ClipboardList,
    },
    {
      label: "Staff Management",
      path: "/manager/staff",
      icon: Users,
    },
  ],

  admin: [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "All Issues",
      path: "/admin/issues",
      icon: ClipboardList,
    },
    {
      label: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      label: "Departments",
      path: "/admin/departments",
      icon: Building2,
    },
  ],
};

// Displays the navigation sidebar.
const Sidebar = ({ role, isOpen, onClose }: SidebarProps) => {

  // Gets the navigation links for the current user's role.
  const links = menuItems[role];

  // Gets the current URL to highlight the active menu link.
  const currentPath = window.location.pathname;

  // Stores the display name for each user role.
  const roleName: Record<UserRole, string> = {
    citizen: "Citizen Portal",
    department_staff: "Department Staff",
    department_manager: "Department Manager",
    admin: "Administration",
  };

  return (
    <>
      {/* Displays a background overlay when the mobile sidebar is open. */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 cursor-pointer bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar navigation panel. */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-200 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Displays the ComIssue brand name. */}
        <div className="flex h-16 items-center border-b border-gray-200 px-6">
          <div>
            <h1 className="text-xl font-bold text-green-900">
              ComIssue
            </h1>

            <p className="text-xs text-gray-500">
              Kathmandu Metropolitan City
            </p>
          </div>
        </div>

        {/* Displays the name of the current user's portal. */}
        <div className="border-b border-gray-100 px-6 py-5">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Workspace
          </p>

          <p className="mt-1 font-semibold text-gray-800">
            {roleName[role]}
          </p>
        </div>

        {/* Displays navigation links based on the user's role. */}
        <nav className="flex-1 space-y-1 px-3 py-5">
          {links.map((item) => {
            // Gets the Lucide icon for the current navigation item.
            const Icon = item.icon;

            return (
              <a
                key={item.path}
                href={item.path}
                onClick={onClose}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  currentPath === item.path
                    ? "bg-green-50 text-green-900"
                    : "text-gray-600 hover:bg-gray-50 hover:text-green-900"
                }`}
              >
                {/* Displays the Lucide navigation icon. */}
                <Icon size={19} />

                {/* Displays the navigation link name. */}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Displays the platform name at the bottom of the sidebar. */}
        <div className="border-t border-gray-200 px-6 py-4">
          <p className="text-xs text-gray-400">
            ComIssue © 2026
          </p>
        </div>
      </aside>
    </>
  );
};

// Exports the Sidebar component for reuse.
export default Sidebar;
