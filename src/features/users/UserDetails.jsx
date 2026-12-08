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
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && user &&
                <div className="details-container">
                    <h3>{user.id}</h3>
                    <p>Name: {user.name}</p>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Website: {user.website}</p>
                    <p>Address: {user.address.suite}, {user.address.street}, {user.address.city}</p>
                    <p>ZipCode: {user.address.zipcode}</p>
                    <p>Company: {user.company.name}</p>
                    <p>Company catchphrase: {user.company.catchPhrase}</p>
                    <p>Business: {user.company.bs}</p>
                </div>
            }
        </>
    )
}

export default UserDetails;