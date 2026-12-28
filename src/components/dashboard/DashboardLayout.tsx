
import { useState } from "react";
import type { ReactNode } from "react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

// Imports the shared user role type.
import type { UserRole } from "../../types/UserRole";

// Defines the properties accepted by DashboardLayout.
interface DashboardLayoutProps {
  role: UserRole;
  title: string;
  children: ReactNode;
}

// Creates the common layout shared by all four dashboards.
const DashboardLayout = ({
  role,
  title,
  children,
}: DashboardLayoutProps) => {

  // Controls whether the sidebar is visible on mobile screens.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Tracks whether the logout request is being processed.
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Gets the saved user information from either browser storage.
  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  // Converts the saved JSON information into a JavaScript object.
  const user = storedUser ? JSON.parse(storedUser) : null;

  // Gets the user's name or displays a default name.
  const userName = user?.name || "User";

  // Handles logout and ends the user's login session.
  const handleLogout = async () => {

    // Prevents multiple logout requests.
    if (isLoggingOut) return;

    // Gets the saved authentication token.
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    // Shows the logout loading state.
    setIsLoggingOut(true);

    try {
      // Sends the logout request to the Rails API.
      if (token) {
        const response = await fetch(
          "http://127.0.0.1:3000/api/v1/logout",
          {
            method: "DELETE",

            // Sends the token so Rails knows which user is logging out.
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Reports an error if the backend rejects the logout request.
        if (!response.ok) {
          throw new Error("Logout request failed.");
        }
      }
    } catch (error) {
      // Displays an error if the server cannot complete logout.
      console.error("Logout error:", error);
    } finally {
      // Removes the saved token from both browser storage locations.
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");

      // Removes the saved user information from both locations.
      localStorage.removeItem("user");
      sessionStorage.removeItem("user");

      // Returns the user to the main login page.
      window.location.href = "/";
    }
  };

  return (
    // Main dashboard container with a light background.
    <div className="min-h-screen bg-[#F7FAF8]">

      {/* Displays navigation links based on the user's role. */}
      <Sidebar
        role={role}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main content area starts beside the sidebar on desktop. */}
      <div className="min-h-screen md:ml-64">

        {/* Displays the page title, username and logout button. */}
        <Topbar
          title={title}
          userName={userName}
          onMenuClick={() => setIsSidebarOpen(true)}
          onLogout={handleLogout}
          isLoggingOut={isLoggingOut}
        />

        {/* Displays the content of the selected dashboard page. */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
};

// Exports the layout so all dashboard pages can reuse it.
export default DashboardLayout;
