export const Hero = () => {
    return (
        <section className="min-h-screen bg-black text-white flex items-center">
            <div className="max-w-6xl mx-auto px-6">
                <p className="text-yellow-400 tracking-widest text-sm mb-4">DESDE 2010</p>
                <h1 className="text-6xl font-bold leading-tight mb-6">
                    El estilo que<br />
                    <span className="text-yellow-400">llevás puesto</span><br />
                    dice todo.
                </h1>
                <p className="text-gray-400 text-lg mb-8 max-w-md">
                    Cortes precisos, atención personalizada y un ambiente 
                    donde cada detalle importa.
                </p>
                <a 
                    href="#contact"
                    className="bg-yellow-400 text-black px-8 py-3 font-bold tracking-wide hover:bg-yellow-300 transition-colors"
                >
                    RESERVAR TURNO
                </a>
            </div>
        </section>
    )
}