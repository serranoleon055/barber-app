export const About = () => {
    return (
        <section id="about" className="bg-gray-900 text-white py-24">
            <div className="max-w-6xl mx-auto px-6 flex gap-16 items-center">
                <div className="flex-1">
                    <p className="text-yellow-400 tracking-widest text-sm mb-2">NUESTRA HISTORIA</p>
                    <h2 className="text-4xl font-bold mb-6">Más de 10 años<br />perfeccionando el oficio.</h2>
                    <p className="text-gray-400 leading-relaxed mb-4">
                        Blade & Co. nació en 2010 con una sola silla y una convicción: 
                        que un buen corte puede cambiar cómo te sentís al salir por la puerta.
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                        Hoy somos un equipo de barberos apasionados que combinan técnica 
                        tradicional con tendencias modernas. Cada cliente es un trabajo único.
                    </p>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                    {[
                        { number: "10+", label: "Años de experiencia" },
                        { number: "5000+", label: "Clientes satisfechos" },
                        { number: "4", label: "Barberos profesionales" },
                        { number: "4.9", label: "Puntuación promedio" },
                    ].map( (stat) => (
                        <div key={stat.label} className="border border-gray-700 p-6 text-center">
                            <p className="text-yellow-400 text-3xl font-bold">{stat.number}</p>
                            <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}