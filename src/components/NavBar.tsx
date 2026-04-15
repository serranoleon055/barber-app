
export const NavBar = () => {
    return (
        <nav className="fixed top-0 w-full bg-black text-white z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold tracking-widest">BLADE & CO.</h1>
                <ul className="flex gap-8 text-sm tracking-wide">
                    <li><a href="#services" className="hover:text-yellow-400 transition-colors">Servicios</a></li>
                    <li><a href="#about" className="hover:text-yellow-400 transition-colors">Nosotros</a></li>
                    <li><a href="#contact" className="hover:text-yellow-400 transition-colors">Contacto</a></li>
                </ul>
            </div>
        </nav>
    )
}
