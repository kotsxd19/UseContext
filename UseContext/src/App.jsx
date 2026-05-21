import { BrowserRouter as Router, Routes, Route, BrowserRouter} from "react-router-dom"
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from './components/ProctetedRouter'
import { Navbar } from './components/Navbar'
import { LoginPage } from './page/LoginPage'
import { HomePage, DashboardPage, AdminPage } from "./page/Pages"
import './index.css'

export default function App(){
  return (
    <AuthProvider> {/* Provee el contexto de autenticacion a toda la app */}
        <BrowserRouter> {/* Habilita el enrutamiento en la app*/}
          <Navbar /> {/* Barra de navegacion que muestra enlaces y estado de autenticacon */}

          <main>
            <Routes> {/* Define las rutas de la aplicacion*/}
              <Route path="/" element={<HomePage />} /> {/* Paagina publica accesible para todos*/}
              <Route path="/login" element={<LoginPage />}/> {/* Pagina de login para usuarios no autenticados*/}

                {/* Rutas protegidas que requieren autenticacion*/}

              <Route path="/dashborad" element={
                <ProtectedRoute> {/* Coponente que verifica si el usuario esta autenticado*/}
                  <DashboardPage /> {/* Pagina accesible solo para usuarios autenticados*/}
                </ProtectedRoute>
              }/>

              <Route path="/admin" element={
                <ProtectedRoute> 
                  <AdminPage />
                </ProtectedRoute>
              }/>
            </Routes>
          </main>

        </BrowserRouter>
    </AuthProvider>
  )
}