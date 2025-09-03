export default function FeaturedDoctorsSection() {
    return (
        <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Nuestros Médicos</h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Conoce a algunos de nuestros profesionales que son parte de nuestra comunidad.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((doctor) => (
                    <div key={doctor} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="h-48 bg-gray-200"></div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg">Dr. Nombre Apellido</h3>
                            <p className="text-blue-600 mb-2">Cardiología</p>
                            <div className="flex items-center mb-3">
                                <div className="flex text-yellow-400">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span key={star}>★</span>
                                    ))}
                                </div>
                                <span className="ml-1 text-gray-600 text-sm">(127 opiniones)</span>
                            </div>
                            <a href={`/doctor/${doctor}`} className="block text-center bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
                                Ver perfil
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
