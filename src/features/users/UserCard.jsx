
import { Link } from "react-router-dom";

function UserCard({ user, onEdit, onDelete }) {
    return (
        <div className="user-card">

            <div className="user-card-header">
                <div className="user-avatar">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                </div>

                <div className="user-card-heading">
                    <h3>{user.name}</h3>
                    <span>{user.department}</span>
                </div>
            </div>

            <div className="user-card-info">
                <div>
                    <span>Username</span>
                    <strong>{user.username}</strong>
                </div>

                <div>
                    <span>Email</span>
                    <strong>{user.email}</strong>
                </div>

                <div>
                    <span>Team</span>
                    <strong>{user.team}</strong>
                </div>

                <div>
                    <span>Job Role</span>
                    <strong>{user.role}</strong>
                </div>

                <div>
                    <span>Location</span>
                    <strong>{user.address?.city || "Not specified"}</strong>
                </div>
            </div>

            <div className="card-buttons">
                <Link to={`/users/${user.id}`} className="view-details" >View Details</Link>

                <button className="edit-btn" onClick={() => onEdit(user)} >Edit</button>

                <button className="delete-btn" onClick={() => onDelete(user.id)} >Delete</button>
            </div>

        </div>
    );
}

export default UserCard;
