const services = [
    { name: "Corte clásico", price: 13000, description: "Corte tradicional adaptado a tu estilo." },
    { name: "Corte + Barba", price: 17000, description: "El combo completo para lucir impecable." },
    { name: "Perfilado de barba", price: 7000, description: "Definición y forma para tu barba." },
    { name: "Afeitado tradicional", price: 5000, description: "Navaja, espuma caliente y toalla húmeda." },
]

export const Services = () => {
    return (
        <section id="services" className="bg-white py-24">
            <div className="max-w-6xl mx-auto px-6">
                <p className="text-yellow-400 tracking-widest text-sm mb-2">LO QUE HACEMOS</p>
                <h2 className="text-4xl font-bold text-gray-900 mb-12">Nuestros servicios</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {services.map( (service) => (
                        <div key={service.name} className="border border-gray-200 p-6 hover:border-yellow-400 transition-colors">
                            <h3 className="font-bold text-gray-900 mb-2">{service.name}</h3>
                            <p className="text-gray-500 text-sm mb-4">{service.description}</p>
                            <p className="text-yellow-400 font-bold text-xl">${service.price.toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}