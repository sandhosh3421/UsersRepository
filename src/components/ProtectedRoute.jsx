
import { Navigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRoles, ownerOnly = false }) {
    const { currentUser } = useAuth();
    const { id } = useParams();

    // Check whether the user is logged in
    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    // Check whether the user's role is permitted
    if (!allowedRoles.includes(currentUser.accessRole)) {
        if (currentUser.accessRole === "admin") {
            return <Navigate to="/admin" replace />;
        }

        return <Navigate to={`/users/${currentUser.id}`} replace />;
    }

    // Employees can only access their own profile
    if (
        ownerOnly &&
        currentUser.accessRole === "employee" &&
        String(currentUser.id) !== id
    ) {
        return <Navigate to={`/users/${currentUser.id}`} replace />;
    }

    return children;
}

export default ProtectedRoute;
