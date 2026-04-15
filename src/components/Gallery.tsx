const images = [
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400",
    "https://images.unsplash.com/photo-1521490779901-cf1a00f63a18?w=400",
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400",
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400",
    "https://images.unsplash.com/photo-1593702288056-f9454571a1e4?w=400",
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400",
]

export const Gallery = () => {
    return (
        <section className="bg-black py-24">
            <div className="max-w-6xl mx-auto px-6">
                <p className="text-yellow-400 tracking-widest text-sm mb-2">NUESTRO TRABAJO</p>
                <h2 className="text-4xl font-bold text-white mb-12">Galería</h2>
                <div className="grid grid-cols-3 gap-3">
                    {images.map( (img, index) => (
                        <div key={index} className="overflow-hidden aspect-square">
                            <img 
                                src={img} 
                                alt={`Trabajo ${index + 1}`}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}