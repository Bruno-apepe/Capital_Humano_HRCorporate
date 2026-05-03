import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Users } from 'lucide-react'

const mockUsers = [
    { id: 1, name: "María López", position: "Nominista", role: "Colaborador" },
    { id: 2, name: "Carlos Ruiz", position: "Analista RRHH", role: "Administrador" },
    { id: 3, name: "Ana Torres", position: "Reclutadora", role: "Colaborador" },
]

export default function AdminUsers() {
    const [users, setUsers] = useState(mockUsers)
    const { user } = useAuth()

    const changeRole = (id, newRole) => {
        setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u))
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            <div className="w-72 bg-white shadow-2xl border-r flex flex-col">
                <div className="p-6 border-b">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-3xl">🏢</div>
                        <div>
                            <h1 className="font-bold text-2xl text-gray-800">Capital Humano</h1>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 p-10">
                <div className="flex items-center gap-3 mb-8">
                    <Users size={36} />
                    <h1 className="text-4xl font-bold">Gestión de Usuarios (PB-02)</h1>
                </div>

                <div className="bg-white rounded-3xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-8 py-6 text-left">Colaborador</th>
                                <th className="px-8 py-6 text-left">Puesto</th>
                                <th className="px-8 py-6 text-left">Rol</th>
                                <th className="px-8 py-6 text-center">Cambiar Rol</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id} className="border-t hover:bg-gray-50">
                                    <td className="px-8 py-6 font-medium">{u.name}</td>
                                    <td className="px-8 py-6 text-gray-600">{u.position}</td>
                                    <td className="px-8 py-6">
                                        <span className={`px-5 py-2 rounded-3xl text-sm font-bold ${u.role === 'Administrador' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <select
                                            value={u.role}
                                            onChange={(e) => changeRole(u.id, e.target.value)}
                                            className="border border-gray-300 rounded-2xl px-5 py-3 focus:outline-none"
                                        >
                                            <option value="Administrador">Administrador</option>
                                            <option value="Colaborador">Colaborador</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}