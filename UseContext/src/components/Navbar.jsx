import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { LockClosedIcon } from '@heroicons/react/24/outline'
 
export function Navbar() {
  const { isAuth, user, logout } = useAuth()
  const navigate = useNavigate()
 
  const handleLogout = () => {
    logout()
    navigate('/login')
  }
 
  return (
    <nav className="w-full sticky top-0 z-50 bg-gray-800 border-b border-white/6">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-bold text-lg text-white">Práctica AuthContext</span>
        </div>
 
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-gray-100 hover:text-white/80">Inicio</Link>
 
          {isAuth ? (
            <>
              <Link to="/dashboard" className="text-sm text-gray-100 hover:text-white/80">Dashboard</Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-sm text-gray-100 hover:text-white/80">Admin</Link>
              )}
             
              <button onClick={handleLogout} className="ml-3 px-3 py-1 rounded-md border border-white/10 text-sm text-gray-100 hover:bg-white/5">Cerrar sesión</button>
            </>
          ) : (
            <Link to="/login" className="ml-3 px-3 py-2 rounded-md bg-gradient-to-r from-green-500 to-green-400 text-white text-sm font-bold">Iniciar sesión</Link>
          )}
        </div>
      </div>
    </nav>
  )
}