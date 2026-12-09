import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"
import { getUserById } from "./userService";
import { useAuth } from "../../context/AuthContext";
import "./profile.css"

function UserDetails() {
    
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();
    const { currentUser, logout } = useAuth();

    const handleBack = () => {
        if (currentUser.accessRole === "admin") {
            navigate("/admin");
        } else {
            logout();
            navigate("/login", { replace: true });
        }
    };

    const fetchUser = async () => {
        setLoading(true);
        setUser(null);
        setError(null);
        try{
            const response = await getUserById(id);
            setUser(response.data);
        } catch (err) {
            if(err.response?.status === 404) setError("User Not Found!");
            else setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, [id]);
    
    return (
        <div className="profile-page">
            <div className="profile-heading">
                <div>
                    <h2>Employee Profile</h2>
                    <p>View employee information and work details.</p>
                </div>
                <button className="back-btn" onClick={handleBack}>Back</button>
            </div>

            {loading && <p className="status-message">Loading employee details...</p>}

            {error && <p className="error-message">{error}</p> }

            {!loading && !error && user && (
                <div className="profile-card">
                    <div className="profile-banner">
                        <div className="profile-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h3>{user.name}</h3>
                            <p>{user.role}</p>
                        </div>
                    </div>

                    <div className="profile-section">
                        <h4>Personal Information</h4>
                        <div className="profile-grid">
                            <div>
                                <span>Employee ID</span>
                                <strong>{user.id}</strong>
                            </div>
                            <div>
                                <span>Username</span>
                                <strong>{user.username}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="profile-section">
                        <h4>Contact Information</h4>
                        <div className="profile-grid">
                            <div>
                                <span>Email</span>
                                <strong>{user.email}</strong>
                            </div>
                            <div>
                                <span>Phone</span>
                                <strong>{user.phone}</strong>
                            </div>
                            <div>
                                <span>Street</span>
                                <strong>{user.address?.street || "Not specified"}</strong>
                            </div>
                            <div>
                                <span>City</span>
                                <strong>{user.address?.city || "Not specified"}</strong>
                            </div>
                            <div>
                                <span>Zip Code</span>
                                <strong>{user.address?.zipcode || "Not specified"}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="profile-section">
                        <h4>Work Information</h4>
                        <div className="profile-grid">
                            <div>
                                <span>Department</span>
                                <strong>{user.department}</strong>
                            </div>
                            <div>
                                <span>Team</span>
                                <strong>{user.team}</strong>
                            </div>
                            <div>
                                <span>Job Role</span>
                                <strong>{user.role}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

}

export default UserDetails;