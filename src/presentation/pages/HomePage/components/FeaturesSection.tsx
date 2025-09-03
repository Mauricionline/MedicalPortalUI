import { Calendar, Search, User } from 'lucide-react'

export default function FeaturesSection() {
    return (
        <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">¿Por qué elegirnos?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Search size={28} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Búsqueda fácil</h3>
                    <p className="text-gray-600">Encuentra al especialista ideal usando nuestros filtros avanzados de búsqueda.</p>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Calendar size={28} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Agenda online</h3>
                    <p className="text-gray-600">Reserva tu cita con sólo unos clics, sin llamadas ni esperas.</p>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <div className="bg-blue-100 text-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <User size={28} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Perfiles verificados</h3>
                    <p className="text-gray-600">Todos nuestros profesionales son verificados y tienen sus credenciales validadas.</p>
                </div>
            </div>
        </div>
    )
}
