import { useNavigate } from "react-router-dom";
import { Video, Users, Plus, LogOut, User } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-navbar">
        <div className="brand">
          <span className="brand-icon">
            <Video size={23} />
          </span>
          <span>Meetora</span>
        </div>

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <p className="dashboard-label">YOUR WORKSPACE</p>

            <h1>Welcome, {user?.name || "User"}!</h1>

            <p>Ready to connect? Start a new meeting or join your team.</p>
          </div>

          <div className="dashboard-user-icon">
            <User size={30} />
          </div>
        </div>

        <div className="dashboard-user-card">
          <h3>Account Information</h3>

          <p>
            <strong>Name:</strong> {user?.name}
          </p>

          <p>
            <strong>Email:</strong> {user?.email}
          </p>
        </div>

        <div className="dashboard-actions">
          <div className="dashboard-action-card">
            <div className="dashboard-action-icon">
              <Plus size={24} />
            </div>

            <h3>New Meeting</h3>

            <p>Start a new video meeting and invite people to join.</p>

            <button className="btn btn-primary" disabled>
              Coming Soon
            </button>
          </div>

          <div className="dashboard-action-card">
            <div className="dashboard-action-icon">
              <Users size={24} />
            </div>

            <h3>Join Meeting</h3>

            <p>Join an existing meeting using a meeting link or code.</p>

            <button className="btn btn-outline" disabled>
              Coming Soon
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
