
import { createContext, useContext, useState } from "react";
import { getUsers } from "../features/users/userService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(() => {
        const savedUser = sessionStorage.getItem("currentUser");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = async (username, password) => {
        const response = await getUsers();

        const foundUser = response.data.find(
            user =>
                user.username === username &&
                user.password === password
        );

        if (!foundUser) {
            return null;
        }

        setCurrentUser(foundUser);
        sessionStorage.setItem(
            "currentUser",
            JSON.stringify(foundUser)
        );

        return foundUser;
    };

    const logout = () => {
        setCurrentUser(null);
        sessionStorage.removeItem("currentUser");
    };

    return (
        <AuthContext.Provider
            value={{ currentUser, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
