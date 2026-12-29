import { Menu, LogOut } from "lucide-react";

// Defines the properties received by the Topbar component.
interface TopbarProps {
  title: string;
  userName: string;
  onMenuClick: () => void;
  onLogout: () => void;
  isLoggingOut: boolean;
}

// Displays the top navigation bar.
const Topbar = ({
  title,
  userName,
  onMenuClick,
  onLogout,
  isLoggingOut,
}: TopbarProps) => {
  return (
    // Keeps the topbar at the top of the dashboard content.
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">

      {/* Displays the mobile menu button and current page title. */}
      <div className="flex items-center gap-4">

        {/* Opens the sidebar on smaller screens. */}
        <button
          type="button"
          onClick={onMenuClick}
          className="cursor-pointer text-gray-600 md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
        </button>

        {/* Displays the current dashboard page title. */}
        <h2 className="text-lg font-semibold text-gray-800">
          {title}
        </h2>
      </div>

      {/* Displays the user information and logout button. */}
      <div className="flex items-center gap-3">

        {/* Displays the user's first initial as an avatar. */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 font-semibold text-green-900">
          {userName.charAt(0).toUpperCase()}
        </div>

        {/* Displays the user's name. */}
        <span className="hidden text-sm font-medium text-gray-700 sm:block">
          {userName}
        </span>

        {/* Calls the logout function when clicked. */}
        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut size={16} />
          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </header>
  );
};

// Exports the Topbar component for reuse.
export default Topbar;