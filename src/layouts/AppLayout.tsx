import { Link, Outlet, useNavigate } from "react-router";
import { logoutUser } from "../shared/utils/authStorage";

export function AppLayout() {
    const navigate = useNavigate();
    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    }
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2>AccessFlow</h2>

        <nav aria-label="Main navigation">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/requests">Requests</Link>
          <Link to="/requests/new">Create Request</Link>
          <Link to="/admin/users">Admin Users</Link>
        </nav>

        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  )
}

