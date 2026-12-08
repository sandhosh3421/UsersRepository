import { useState, useEffect } from "react";
import { getUsers, createUser } from "../features/users/userService";
import UserCard from "../features/users/UserCard";
import UserForm from "../features/users/UserForm";

function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filterString, setFilterString] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [createError, setCreateError] = useState(null);

    const handleCreateUser = async (newUser) => {
        setCreateError(null);

        try {
            const response = await createUser(newUser);

            setUsers(prevUsers => [...prevUsers, response.data]);
            setShowForm(false);
        } catch (err) {
            setCreateError("Failed to create user. Please try again.");
            throw err;
        }
    };

    const fetchUsers = async () => {
        setError(null);
        try {
            const response = await getUsers();
            setUsers(response.data);
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false);
        }
    };

    const searchTerm = filterString.trim().toLowerCase();
    const filteredUsers = users.filter(user => {
        return user.name.toLowerCase().includes(searchTerm) || user.address.city.toLowerCase().includes(searchTerm) || user.company.name.toLowerCase().includes(searchTerm)
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <>
            <div className="search-section">
                <input className="search-input" type="search" name="filterString" id="filterString" placeholder="Search by name, city or company" onChange={(e) => setFilterString(e.target.value)}/>
            </div>

            <div className="create-user-section">
                <button onClick={() => setShowForm(prev => !prev)}>
                    {showForm ? "Close Form" : "Create New User"}
                </button>
            </div>

            {createError && <p className="error-message">{createError}</p>}

            {showForm && (
                <UserForm
                    onSubmit={handleCreateUser}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <div className="users-grid">
                {!loading && !error && filteredUsers.length > 0 && filteredUsers.map(user => (
                    <div key={user.id}>
                        <UserCard user={user} />
                    </div>
                ))}
            </div>
            {!loading && !error && filteredUsers.length === 0 && <h4>No Users Found!</h4>}
        </>
    )
}

export default Home