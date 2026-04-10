import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function DashboardLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-[#594A66] text-white py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl font-semibold">Admin Dashboard</h1>
        <nav>
          <ul className="flex items-center gap-6">
            <li>
              <Link to="/dashboard" className="hover:text-gray-300">
                Home
              </Link>
            </li>
            <li>
              <Link to="/dashboard/change-password" className="hover:text-gray-300">
                Change Password
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="hover:text-gray-300">
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
