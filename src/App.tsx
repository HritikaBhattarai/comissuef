
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Signup from "./pages/Signup";

// Display the correct page based on the URL.
function App() {
  const path = window.location.pathname;

  if (path === "/admin-login") {
    return <AdminLogin />;
  }

   if (path === "/signup") {
    return <Signup />;
  }

  return <Login />;
}

export default App;
