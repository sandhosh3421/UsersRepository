import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom"
import { getUserById } from "./userService";

function UserDetails() {
    
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { id } = useParams();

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
        <>

            <Link to='/' className="back-link">Back</Link>
            {loading && <p className="status-message">Loading employee details...</p>}
            {error && <p className="error-message">{error}</p>}
            {!loading && !error && user &&
                <div className="details-container">
                    <h2>Employee Details</h2>
                    <h3>{user.id}</h3>
                    <p>Name: {user.name}</p>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Address: {user.address.street}, {user.address.city}, {user.address.zipcode}</p>
                    <p>Department: {user.department}</p>
                    <p>Team: {user.team}</p>
                    <p>Role: {user.role}</p>
                </div>
            }
        </>
    )
}

export default UserDetails;