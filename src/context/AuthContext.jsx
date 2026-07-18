import { createContext } from "react";
import { useState } from "react";

const AuthContext = createContext();

function AuthProvider({ children }) {
    const savedUser = localStorage.getItem("party_menu_user");
    const [user, setUser] = useState(
        savedUser ? JSON.parse(savedUser) : null
    );
    const [token,setToken]=useState(localStorage.getItem('party_menu_token') || null);

    const isAuthenticated = !!token;
    const login = (token,user) => {
        setToken(token);
        setUser(user);
        localStorage.setItem('party_menu_token', token);
        localStorage.setItem('party_menu_user', JSON.stringify(user));
    }
    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('party_menu_token');
        localStorage.removeItem('party_menu_user');
    }

    return (
        <AuthContext.Provider value={{ token, user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );

}
export { AuthContext,AuthProvider};
