import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

//Componente de ruta protegida uqe verifica si el usuario esta autenticado y ,opcionalmente si tiene rol de admin
export function ProtectedRoute({children, adminOnly = false}) {
    const { isAuth, isAdmin} = useAuth(); //Obtiene el estado de auteticacion y rol del usuario desde el contexto

    //Si el usuario no esta autenticado, redirige a la pagina de login
    if(!isAuth) return <Navigate to='/login' replace/>

    //Si la ruta es solo para admins y el usuario no es admin, redirige a la pagina de inicio
    if(adminOnly && !isAdmin) return <Navigate to='/' replace/>

    //si el usuario esta autenticado (y tiene el rol adecuado si es necesario), redenriza los hijos ( la pagina protegida)
    return children;
}


