import { Link } from "react-router-dom";

function UserCard({user}) {
  return (
    <div className="user-card">
        <h3>{user.name}</h3>
        <p>{user.username}</p>
        <p>{user.email}</p>
        <p>{user.company.name}</p>
        <p>{user.address.city}</p>
        <Link to={`/users/${user.id}`} className="view-details">view details</Link>
    </div>
  )
}

export default UserCard;