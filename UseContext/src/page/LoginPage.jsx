import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { LockClosedIcon } from '@heroicons/react/24/outline'
 
export function LoginPage() {
    const { login, loading, error } = useAuth()
    const navigate = useNavigate()
 
    const [form, setForm] = useState({ email: '', password: '' })
 
    const handleChange = e =>
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
 
    const handleSubmit = async e => {
        e.preventDefault()
        const result = await login(form.email, form.password)
        if (result.ok) navigate('/dashboard')
    }
 
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-6">
            <div className="w-full max-w-md bg-white/5 backdrop-blur-sm border border-white/6 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6"><LockClosedIcon className="inline h-6 w-6 mr-2 text-indigo-400" />Iniciar sesión</h2>
 
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <label className="text-sm text-gray-300">Email
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="admin@demo.com"
                            required
                            className="mt-2 w-full px-3 py-2 rounded-md bg-transparent border border-white/10 text-white focus:border-indigo-400"
                        />
                    </label>
 
                    <label className="text-sm text-gray-300">Password
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="123456"
                            required
                            className="mt-2 w-full px-3 py-2 rounded-md bg-transparent border border-white/10 text-white focus:border-indigo-400"
                        />
                    </label>
 
                    {error && <p className="text-sm text-red-400">{error}</p>}
 
                    <button type="submit" disabled={loading} className="mt-2 px-4 py-2 rounded-md bg-gradient-to-r from-red-500 to-red-700 text-white font-semibold">
                        {loading ? 'Verificando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    )
}