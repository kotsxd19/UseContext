import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { HomeIcon, ChartBarIcon, Cog6ToothIcon } from '@heroicons/react/24/outline'
 
export function HomePage() {
    const { isAuth } = useAuth()
 
 
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-gray-900 to-gray-800">
            <div className="w-full max-w-2xl bg-white/5 border border-white/6 rounded-2xl p-8">
                <h1 className="text-2xl font-bold text-white mb-2"><HomeIcon className="inline h-6 w-6 mr-2 text-indigo-400" />Inicio</h1>
                <p className="text-gray-300 mb-6">Bienvenido al demo de <strong>AuthContext</strong> con React + Vite.</p>
            </div>
        </div>
    )
}
 
export function DashboardPage() {
    const { user } = useAuth()
 
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-gray-900 to-gray-800">
            <div className="max-w-4xl mx-auto bg-white/5 border border-white/6 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-2"><ChartBarIcon className="inline h-6 w-6 mr-2 text-indigo-400" />Dashboard</h2>
                <p className="text-gray-300 mb-4">Solo los usuarios autenticados pueden ver esta página.</p>
 
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-transparent border border-white/6 rounded-md p-4 text-gray-100">
                        <p><strong>ID:</strong> {user.id}</p>
                        <p><strong>Nombre:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Rol:</strong> <span className={`px-2 py-1 rounded-full ${user.role === 'admin' ? 'bg-indigo-600 text-white' : 'bg-emerald-500 text-white'}`}>{user.role}</span></p>
                    </div>
                </div>
 
                {user.role === 'admin' && (
                    <Link to="/admin" className="inline-block px-4 py-2 rounded-md border border-white/10 text-white">Ir al panel Admin →</Link>
                )}
            </div>
        </div>
    )
}
 
export function AdminPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-gray-900 to-gray-800 ">
            <div className="max-w-3xl mx-auto bg-white/5 border border-white/6 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-2"><Cog6ToothIcon className="inline h-6 w-6 mr-2 text-indigo-400" />Panel de Administración</h2>
                <p className="text-gray-300">Esta ruta requiere <strong>rol admin</strong>.</p>
                <p className="text-gray-300">Si intentas acceder con rol <em>user</em>, serás redirigido al dashboard.</p>
            </div>
        </div>
    )
}