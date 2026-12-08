import { useState, useEffect } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../features/users/userService";
import UserCard from "../features/users/UserCard";
import UserForm from "../features/users/UserForm";

function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filterString, setFilterString] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [formError, setFormError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    const handleCreateUser = async (newUser) => {
        setFormError(null);

        try {
            const response = await createUser(newUser);

            setUsers(prevUsers => [...prevUsers, response.data]);
            setShowForm(false);
        } catch (err) {
            setFormError("Failed to create user. Please try again.");
            throw err;
        }
    };

    const handleUpdateUser = async (updatedUser) => {
        setFormError(null);
        try {
            const response = await updateUser(selectedUser.id, updatedUser);

            setUsers(prevUsers =>
                prevUsers.map(user =>
                    user.id === selectedUser.id ? response.data : user
                )
            );

            setSelectedUser(null);
        } catch (err) {
            setFormError("Failed to update employee. Please try again.");
            throw err;
        }
    };

    const handleDeleteUser = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            await deleteUser(id);

            setUsers(prevUsers =>
                prevUsers.filter(user => user.id !== id)
            );
        } catch (err) {
            setFormError("Failed to delete employee. Please try again.");
        }
    };

    const fetchUsers = async () => {
        setError(null);
        try {
            const response = await getUsers();
            setUsers(response.data);
        } catch (err) {
            setError("Failed to fetch employees. Please try again.")
        } finally {
            setLoading(false);
        }
    };

    const searchTerm = filterString.trim().toLowerCase();
    const filteredUsers = users.filter(user => {
        return user.name.toLowerCase().includes(searchTerm) || user.address.city.toLowerCase().includes(searchTerm) || user.role.toLowerCase().includes(searchTerm);
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <>
            <div className="search-section">
                <input className="search-input" type="search" name="filterString" id="filterString" placeholder="Search by name, city or role" onChange={(e) => setFilterString(e.target.value)}/>
            </div>

            <div className="create-user-section">
                <button onClick={() => {
                    setSelectedUser(null);
                    setShowForm(prev => !prev);
                }}>
                    {showForm ? "Close Form" : "Create New Employee"}
                </button>
            </div>

            {formError && <p className="error-message">{formError}</p>}

            {(showForm || selectedUser) && (
                <UserForm
                    initialData={selectedUser}
                    onSubmit={selectedUser ? handleUpdateUser : handleCreateUser}
                    onCancel={() => {
                        setShowForm(false);
                        setSelectedUser(null);
                    }}
                />
            )}

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <div className="users-grid">
                {!loading && !error && filteredUsers.length > 0 && filteredUsers.map(user => (
                    <div key={user.id}>
                        <UserCard 
                            user={user}
                            onEdit={(user) => {
                                setShowForm(false);
                                setSelectedUser(user);
                            }}
                            onDelete={handleDeleteUser} />
                    </div>
                ))}
            </div>
            {!loading && !error && filteredUsers.length === 0 && <h4>No Users Found!</h4>}
        </>
    )
}

export default Home