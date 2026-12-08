import { Link } from "react-router-dom";

function UserCard({user, onEdit, onDelete}) {
  return (
    <div className="user-card">
        <h3>{user.name}</h3>
        <p>Username: {user.username}</p>
        <p>Email: {user.email}</p>
        <p>Department: {user.department}</p>
        <p>Team: {user.team}</p>
        <p>Role: {user.role}</p>
        <p>Location: {user.address.city}</p>
        <Link to={`/users/${user.id}`} className="view-details">view details</Link>
        <button onClick={() => onEdit(user)}>Edit</button>
        <button onClick={() => onDelete(user.id)}>Delete</button>
    </div>
  )
}

export default UserCard;