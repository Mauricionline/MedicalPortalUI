export default function TestimonialsSection() {
    return (
        <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Lo que dicen nuestros usuarios</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((testimonial) => (
                    <div key={testimonial} className="bg-gray-50 p-6 rounded-lg">
                        <div className="flex text-yellow-400 mb-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span key={star}>★</span>
                            ))}
                        </div>
                        <p className="text-gray-700 mb-4">"El servicio fue excelente, pude encontrar un especialista rápidamente y la consulta fue muy profesional. Volveré a usar esta plataforma."</p>
                        <div className="flex items-center">
                            <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
                            <div>
                                <p className="font-medium text-black">Nombre del Usuario</p>
                                <p className="text-gray-500 text-sm">Paciente</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
