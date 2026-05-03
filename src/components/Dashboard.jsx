import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, Users, Home, BarChart3 } from 'lucide-react';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="w-72 bg-white shadow-2xl border-r flex flex-col">
                <div className="p-6 border-b">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-3xl">🏢</div>
                        <div>
                            <h1 className="font-bold text-2xl text-gray-800">Capital Humano</h1>
                            <p className="text-xs text-gray-500">RRHH Pro</p>
                        </div>
                    </div>
                </div>

                <div className="p-6">
                    <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-3xl">
                        <div className="text-4xl">{user?.avatar || '👤'}</div>
                        <div className="flex-1">
                            <p className="font-semibold text-gray-800">{user?.name}</p>
                            <p className="text-blue-600 text-sm">{user?.role}</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-3">
                    <div className="flex items-center gap-3 px-6 py-4 bg-blue-50 rounded-3xl mx-3 font-medium text-blue-600">
                        <Home /> Dashboard
                    </div>
                    {user?.role === 'admin' && (
                        <button
                            onClick={() => navigate('/admin')}
                            className="flex w-full items-center gap-3 px-6 py-4 text-gray-700 hover:bg-gray-100 rounded-3xl mx-3 font-medium mt-2"
                        >
                            <Users /> Gestión de Usuarios
                        </button>
                    )}
                    <div className="flex items-center gap-3 px-6 py-4 text-gray-700 hover:bg-gray-100 rounded-3xl mx-3 font-medium mt-2">
                        <BarChart3 /> Reportes
                    </div>
                </nav>

                <div className="p-6 border-t mt-auto">
                    <button
                        onClick={() => { logout(); navigate('/'); }}
                        className="flex w-full items-center justify-center gap-2 text-red-600 hover:bg-red-50 py-4 rounded-3xl font-medium"
                    >
                        <LogOut /> Cerrar sesión
                    </button>
                </div>
            </div>

            {/* Contenido principal */}
            <div className="flex-1 p-10">
                <h1 className="text-5xl font-bold text-gray-800 mb-2">¡Bienvenido, {user?.name}!</h1>
                <p className="text-2xl text-gray-600"></p>
            </div>
        </div>
    );
}