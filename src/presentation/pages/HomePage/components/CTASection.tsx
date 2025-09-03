export default function CTASection() {
    return (
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Listo para mejorar tu salud?</h2>
            <p className="mb-8 max-w-2xl mx-auto">Comienza hoy mismo a buscar el médico adecuado para tus necesidades y agenda tu cita en minutos.</p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <a href="/doctors" className="bg-white text-blue-600 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors font-medium">
                    Buscar médicos
                </a>
                <a href="/register" className="bg-blue-700 text-white px-8 py-3 rounded-md hover:bg-blue-800 transition-colors font-medium">
                    Crear cuenta
                </a>
            </div>
        </div>
    )
}
