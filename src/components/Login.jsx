import { useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom'
import { Lock, User } from 'lucide-react'

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        if (login(username, password)) {
            navigate('/dashboard')
        } else {
            setError('Usuario o contraseña incorrectos')
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-10 text-white text-center">
                    <div className="mx-auto w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl mb-4">
                        🏢
                    </div>
                    <h1 className="text-4xl font-bold">Capital Humano</h1>
                    <p className="text-blue-100 mt-2">Plataforma RRHH</p>
                </div>

                <div className="p-8">
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div>
                                <label className="flex items-center gap-2 text-gray-700 mb-2">
                                    <User size={20} /> Usuario
                                </label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full px-4 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 transition-all"
                                    placeholder="admin o usuario"
                                    required
                                />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-gray-700 mb-2">
                                    <Lock size={20} /> Contraseña
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 transition-all"
                                    placeholder="123"
                                    required
                                />
                            </div>

                            {error && <p className="text-red-500 text-center font-medium">{error}</p>}

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 rounded-2xl hover:scale-105 transition-all duration-200 shadow-lg text-lg"
                            >
                                Iniciar sesión
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}