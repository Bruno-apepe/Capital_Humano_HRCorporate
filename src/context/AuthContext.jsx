import { createContext, useState, useContext } from 'react';

export const AuthContext = createContext();

// ¡Esta es la pieza que faltaba! Creamos y exportamos tu hook personalizado
export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (username, password) => {
        const mockUsers = [
            { id: 1, username: 'admin', password: '123', role: 'admin', name: 'Bruno Alberto' },
            { id: 2, username: 'usuario', password: '123', role: 'rrhh', name: 'María López' },
        ];

        const foundUser = mockUsers.find(u => u.username === username && u.password === password);
        if (foundUser) {
            setUser(foundUser);
            return foundUser;
        }
        return null;
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};