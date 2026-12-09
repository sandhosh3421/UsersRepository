
import Home from "./pages/Home";
import Login from "./pages/Login";
import UserDetails from "./features/users/UserDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";
import { Route, Routes, Navigate } from "react-router-dom";

function App() {
    return (
        <div className="app-container">
            <Header />

            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route path="/login" element={<Login />} />

                <Route path="/admin"
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <Home />
                        </ProtectedRoute>
                    } />

                <Route path="/users/:id" element={
                        <ProtectedRoute allowedRoles={["admin", "employee"]} ownerOnly >
                            <UserDetails />
                        </ProtectedRoute>
                    } />
            </Routes>
        </div>
    );
}

export default App;
