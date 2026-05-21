import { createContext,useEffect, useCallback, useState, use } from "react";

export const AuthContext = createContext();

const USERS = [
    {
        id: 1, email: 'admin@gmail.com', password: 'admin123', name: 'kenneth orellana', role: 'admin'
    },{
        id: 2, email: 'user@gmail.com', password: 'user123', name: 'Javier iraheta', role: 'user'
    }
]

export function AuthProvider({ children }){
    const [user, setUser] = useState(null) // usuario autenticado
    const [loading, setLoading] = useState(false) //estado intermedio entre req y res
    const [error, setError] = useState(null) // const para manejar errore

    const login = useCallback(async(email, password) => {
        setLoading(true);
        setError(null);

        await new Promise(resolve => setTimeout(resolve, 800)); //simula una llamada a la API
        const foundUser = USERS.find(u => u.email === email && u.password === password);
        if(foundUser){
            const { password:_, ...user} = foundUser //Excluye la contraseña del objeto de usuario para no almacenarla en el estado
            setUser(user);
            setLoading(false);
            return{ ok: true};
        }

        setError('Credenciales invalidas');
        setLoading(false);
        return{ ok: false, error: 'Credenciales invalidas'};
    }, []);

    const logout = userCallback(() => {
        setUser(null);
        setError(null);
    }, [])

    const value = {
        user,
        isAuth: !!user,
        isAdmin: user?.role === 'admin',
        loading,
        error,
        login,
        logout
    }

    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}