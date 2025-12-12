import { useLocation, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const user = state?.user || { email: "demo@example.com", name: "Demo User" };

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h1>Welcome, {user.name || user.email}</h1>
        <div className="info">You are logged in (demo).</div>

        <button
          className="logout-btn"
          onClick={() => {
            // simple demo logout -> go back to login
            navigate("/", { replace: true });
          }}
        >
          Log out
        </button>
      </div>
    </div>
  );
}
