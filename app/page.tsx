export default function Home() {
  const products = [
    {
      id: 1,
      name: "Air Elite Pro",
      price: 189.99,
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80",
      description: "Máximo rendimiento en la cancha"
    },
    {
      id: 2,
      name: "Court Master X",
      price: 159.99,
      image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?w=500&q=80",
      description: "Comodidad y estilo supremo"
    },
    {
      id: 3,
      name: "Slam Dunk Elite",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
      description: "Para los más exigentes"
    },
    {
      id: 4,
      name: "Velocity Pro",
      price: 169.99,
      image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=500&q=80",
      description: "Velocidad y agilidad"
    }
  ];

  const features = [
    {
      title: "Tecnología Avanzada",
      description: "Amortiguación de última generación para máximo confort",
      icon: "⚡"
    },
    {
      title: "Diseño Premium",
      description: "Estilo que destaca dentro y fuera de la cancha",
      icon: "✨"
    },
    {
      title: "Durabilidad",
      description: "Materiales de alta calidad que duran temporadas",
      icon: "🛡️"
    },
    {
      title: "Envío Gratis",
      description: "En todos los pedidos superiores a $100",
      icon: "🚚"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-orange-600">🏀 CourtKicks</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#productos" className="text-gray-700 hover:text-orange-600 transition">Productos</a>
              <a href="#nosotros" className="text-gray-700 hover:text-orange-600 transition">Nosotros</a>
              <a href="#contacto" className="text-gray-700 hover:text-orange-600 transition">Contacto</a>
            </div>
            <button className="bg-orange-600 text-white px-6 py-2 rounded-full hover:bg-orange-700 transition">
              Carrito (0)
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Eleva tu juego al siguiente nivel
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Las mejores zapatillas de basketball para jugadores que buscan rendimiento, estilo y comodidad profesional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transition transform hover:scale-105">
                  Ver Colección
                </button>
                <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-900 hover:text-white transition">
                  Nuevos Lanzamientos
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=800&q=80"
                alt="Basketball player"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Productos Destacados</h2>
            <p className="text-xl text-gray-600">Las zapatillas favoritas de los profesionales</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg bg-gray-100 mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Nuevo
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-600">${product.price}</span>
                  <button className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-600 transition">
                    Agregar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Únete a la elite del basketball
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Suscríbete y recibe un 15% de descuento en tu primera compra
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu email"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition">
              Suscribirse
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">50k+</div>
              <div className="text-gray-400">Clientes Satisfechos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">200+</div>
              <div className="text-gray-400">Modelos Disponibles</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">98%</div>
              <div className="text-gray-400">Valoración Positiva</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-400">Soporte al Cliente</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold text-orange-600 mb-4">🏀 CourtKicks</div>
              <p className="text-gray-400">
                Tu tienda de confianza para zapatillas de basketball profesionales.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Comprar</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-600 transition">Nuevos Lanzamientos</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Ofertas</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Más Vendidos</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Colecciones</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Ayuda</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-600 transition">Guía de Tallas</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Envíos</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Devoluciones</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Síguenos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-600 transition">Instagram</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Facebook</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">Twitter</a></li>
                <li><a href="#" className="hover:text-orange-600 transition">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CourtKicks. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
