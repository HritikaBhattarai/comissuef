import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Signup from "./pages/Signup";

// Imports all four dashboard components.
import CitizenDashboard from "./pages/dashboards/CitizenDashboard";
import StaffDashboard from "./pages/dashboards/StaffDashboard";
import ManagerDashboard from "./pages/dashboards/ManagerDashboard";
import AdminDashboard from "./pages/dashboards/AdminDashboard";

// import the citizen pages.
import MyReports from "./pages/citizen/MyReports";
import ReportIssue from "./pages/citizen/ReportIssue";

//imports the staff issues page.
import StaffIssues from "./pages/staff/StaffIssues";

//import managerissues
import ManagerIssues from "./pages/manager/ManagerIssues";

//import staffmanagement 
import StaffManagement from "./pages/manager/StaffManagement";

// Imports the shared user role type.
import type { UserRole } from "./types/UserRole";

// Controls which page the user can access.
function App() {
  // Gets the current URL path.
  const path = window.location.pathname;

  // Allows users to open signup without logging in.
  if (path === "/signup") {
    return <Signup />;
  }

  // Allows administrators to open their separate login page.
  if (path === "/admin-login") {
    return <AdminLogin />;
  }

  // Gets the saved user information from browser storage.
  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  // Gets the saved authentication token.
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  // Shows login if the user's session is missing.
  if (!storedUser || !token) {
    return <Login />;
  }

  // Stores the user's role using the shared UserRole type.
  let user: { role: UserRole };

  try {
    // Converts the saved JSON information into an object.
    user = JSON.parse(storedUser);
  } catch {
    // Clears invalid saved login information.
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");

    return <Login />;
  }

  // Opens the citizen dashboard only for citizens.
  if (path === "/citizen/dashboard" && user.role === "citizen") {
    return <CitizenDashboard />;
  }

  // Opens My Reports only for citizens.
  if (path === "/citizen/issues" && user.role === "citizen") {
    return <MyReports />;
  }

  // Opens Report an Issue only for citizens.
  if (path === "/citizen/report" && user.role === "citizen") {
    return <ReportIssue />;
  }

  // Opens the staff dashboard only for department staff.
  if (path === "/staff/dashboard" && user.role === "department_staff") {
    return <StaffDashboard />;
  }

  // Opens assigned issues only for department staff.
  if (path === "/staff/issues" && user.role === "department_staff") {
  return <StaffIssues />;
  }

  // Opens the manager dashboard only for department managers.
  if (path === "/manager/dashboard" && user.role === "department_manager") {
    return <ManagerDashboard />;
  }

  // Opens department issues only for department managers.
if (path === "/manager/issues" && user.role === "department_manager") {
  return <ManagerIssues />;
}


  // Opens Staff Management only for department managers.
if (path === "/manager/staff" && user.role === "department_manager") {
  return <StaffManagement />;
}


  // Opens the admin dashboard only for administrators.
  if (path === "/admin/dashboard" && user.role === "admin") {
    return <AdminDashboard />;
  }

  // Shows login if the user tries to access another role's page.
  return <Login />;
}

// Exports App so main.tsx can render it.
export default App;
