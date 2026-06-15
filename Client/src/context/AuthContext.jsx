import { createContext } from 'react';
import { useState } from 'react'; 

const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
    const [user,setUser] = useState(null)
    return <AuthContext.Provider>{children}</AuthContext.Provider>;
}