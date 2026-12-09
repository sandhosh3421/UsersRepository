
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./header.css";

function Header() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    if (!currentUser) return null;

    return (
        <header className="app-header">
            <div className="header-brand">
                <h1>Employee Directory</h1>
                <p>Manage your workplace, simply.</p>
            </div>

            <div className="header-user">
                <div className="user-info">
                    <span className="welcome-text">Welcome back</span>
                    <strong>{currentUser.name}</strong>
                    <span className="role-label">
                        {currentUser.accessRole}
                    </span>
                </div>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </header>
    );
}

export default Header;
