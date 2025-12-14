

// ??? Not sure if we need this or not. Along with wrapping App in <AuthProvider>, makes 
// currentUser available across the app w/o prop drilling 

import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        async function fetchCurrentUser() {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    //setMessage("Log in to retrieve groups");
                    return;
                }
                const response = await fetch("http://localhost:9000/api/users/me", {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                }); //TODO change endpoint
                if (!response.ok) throw new Error("Failed to get current user");
                const data = await response.json();
                setCurrentUser(data);
            } catch (err) {
                console.error("Could not get current user:", err);
            }
        }
        fetchCurrentUser();
       // setCurrentUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ currentUser }}>
            {children}
        </AuthContext.Provider>
    );
}
