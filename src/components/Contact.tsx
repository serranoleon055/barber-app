export const Contact = () => {
    return (
        <section id="contact" className="bg-white py-24">
            <div className="max-w-6xl mx-auto px-6">
                <p className="text-yellow-400 tracking-widest text-sm mb-2">ENCONTRANOS</p>
                <h2 className="text-4xl font-bold text-gray-900 mb-12">Contacto</h2>
                <div className="grid grid-cols-2 gap-16">
                    <div className="flex flex-col gap-8">
                        <div>
                            <h3 className="font-bold text-gray-900 mb-2">Dirección</h3>
                            <p className="text-gray-500">Av. Belgrano Sur 2213, Santiago del Estero</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-2">Horarios</h3>
                            <p className="text-gray-500">Lunes a Viernes: 9:00 — 20:00</p>
                            <p className="text-gray-500">Sábados: 9:00 — 17:00</p>
                            <p className="text-gray-500">Domingos: Cerrado</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-2">Teléfono</h3>
                            <p className="text-gray-500">+54 3856235346</p>
                        </div>
                    </div>
                    <div className="bg-black text-white p-8 flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">¿Listo para el cambio?</h3>
                            <p className="text-gray-400">Escribinos por WhatsApp y reservá tu turno.</p>
                        </div>
                        <a 
                            href=""
                            className="bg-yellow-400 text-black px-6 py-3 font-bold text-center hover:bg-yellow-300 transition-colors mt-8"
                        >
                            ESCRIBIR POR WHATSAPP
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}