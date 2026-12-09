
import { useState, useEffect } from "react";
import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from "../features/users/userService";

import UserCard from "../features/users/UserCard";
import UserForm from "../features/users/UserForm";
import "./home.css";

function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [filterString, setFilterString] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [formError, setFormError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    // Close modal
    const closeModal = () => {
        setShowForm(false);
        setSelectedUser(null);
        setFormError(null);
    };

    // Create Employee
    const handleCreateUser = async (newUser) => {
        setFormError(null);

        try {
            const firstName = newUser.name.trim()
                .split(" ")[0]
                .toLowerCase();

            const lastFourDigits = newUser.phone.slice(-4);

            const userWithPassword = {
                ...newUser,
                password: `${firstName}${lastFourDigits}`,
                accessRole: "employee"
            };

            const response = await createUser(userWithPassword);

            setUsers(prevUsers => [...prevUsers, response.data]);

            closeModal();

        } catch (err) {
            setFormError("Failed to create employee. Please try again.");
            throw err;
        }
    };

    // Update Employee
    const handleUpdateUser = async (updatedUser) => {
        setFormError(null);

        try {
            const response = await updateUser(selectedUser.id, {
                ...updatedUser,
                password: selectedUser.password,
                accessRole: selectedUser.accessRole
            });

            setUsers(prevUsers =>
                prevUsers.map(user =>
                    user.id === selectedUser.id
                        ? response.data
                        : user
                )
            );

            closeModal();

        } catch (err) {
            setFormError("Failed to update employee. Please try again.");
            throw err;
        }
    };

    // Delete Employee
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

    // Fetch Employees
    const fetchUsers = async () => {
        setError(null);

        try {
            const response = await getUsers();
            setUsers(response.data);

        } catch (err) {
            setError("Failed to fetch employees. Please try again.");

        } finally {
            setLoading(false);
        }
    };

    // Search employees
    const searchTerm = filterString.trim().toLowerCase();

    const filteredUsers = users.filter(user => {
        return (
            user.name.toLowerCase().includes(searchTerm) ||
            (user.address?.city ?? "").toLowerCase().includes(searchTerm) ||
            user.role.toLowerCase().includes(searchTerm)
        );
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="dashboard">

            {/* Dashboard Heading */}
            <div className="dashboard-heading">
                <div>
                    <h2>Employees</h2>
                    <p>Manage and organize your team members.</p>
                </div>

                <div className="employee-count">
                    <span>Total Employees</span>
                    <strong>{users.length-1}</strong>
                </div>
            </div>

            {/* Search and Create */}
            <div className="dashboard-toolbar">
                <input
                    className="search-input"
                    type="search"
                    placeholder="Search by name, city or role..."
                    value={filterString}
                    onChange={(e) => setFilterString(e.target.value)}
                />

                <button
                    className="create-user-btn"
                    onClick={() => {
                        setSelectedUser(null);
                        setFormError(null);
                        setShowForm(true);
                    }}
                >
                    + Add Employee
                </button>
            </div>

            {/* Dashboard Error */}
            {formError && !showForm && (
                <p className="error-message">{formError}</p>
            )}

            {/* Employee Directory */}
            {loading && (
                <p className="status-message">
                    Loading employees...
                </p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {!loading && !error && (
                <div className="users-grid">
                    {filteredUsers.length > 0 ? (
                        filteredUsers.map(user => (
                            <UserCard
                                key={user.id}
                                user={user}
                                onEdit={(selectedEmployee) => {
                                    setShowForm(false);
                                    setFormError(null);
                                    setSelectedUser(selectedEmployee);
                                }}
                                onDelete={handleDeleteUser}
                            />
                        ))
                    ) : (
                        <p className="empty-message">
                            No employees found!
                        </p>
                    )}
                </div>
            )}

            {/* Employee Form Modal */}
            {(showForm || selectedUser) && (
                <div
                    className="modal-overlay"
                    onClick={closeModal}
                >
                    <div
                        className="modal-content"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <h2 id="modal-title">
                                {selectedUser
                                    ? "Edit Employee"
                                    : "Add New Employee"}
                            </h2>

                            <button
                                type="button"
                                className="modal-close-btn"
                                onClick={closeModal}
                                aria-label="Close modal"
                            >
                                &times;
                            </button>
                        </div>

                        {formError && (
                            <p className="error-message">
                                {formError}
                            </p>
                        )}

                        <UserForm
                            initialData={selectedUser}
                            onSubmit={
                                selectedUser
                                    ? handleUpdateUser
                                    : handleCreateUser
                            }
                            onCancel={closeModal}
                        />
                    </div>
                </div>
            )}

        </div>
    );
}

export default Home;
