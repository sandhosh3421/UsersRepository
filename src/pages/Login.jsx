import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../features/users/userService";
import { useAuth } from "../context/AuthContext";
import "./login.css";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const {login} = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const loggedInUser = await login(username, password);

            if (!loggedInUser) {
                setError("Invalid username or password");
                return;
            }

            if (loggedInUser.accessRole === "admin") {
                navigate("/admin");
            } else if (loggedInUser.accessRole === "employee") {
                navigate(`/users/${loggedInUser.id}`);
            } else {
                setError("Invalid account role");
            }

        } catch (err) {
            setError("Unable to login. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Employee Directory</h2>
                <p>Login to your account</p>

                <label>Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                />

                {error && <p className="error-message">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}

export default Login;