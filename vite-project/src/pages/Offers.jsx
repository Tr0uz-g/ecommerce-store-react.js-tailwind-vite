import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Clock, Zap, Tag, ArrowRight, Star } from "lucide-react";

export default function Offers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Scroll al inicio
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    fetch("http://localhost:4000/api/items")
      .then((res) => res.json())
      .then((data) => {
        // Simular productos con descuento (en una app real vendría de la API)
        const productsWithDiscount = data.slice(0, 6).map(product => ({
          ...product,
          originalPrice: (parseFloat(product.price.replace(",", ".")) * 1.1).toFixed(2),
          discount: 10,
          timeLeft: Math.floor(Math.random() * 24) + 1 // Horas restantes aleatorias
        }));
        setProducts(productsWithDiscount);
      })
      .catch((err) => console.error("Error cargando productos:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleAddToCart = (product) => {
    // Aquí iría la lógica para añadir al carrito
    console.log("Añadiendo al carrito:", product);
  };

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">Cargando ofertas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full backdrop-blur-sm mb-6">
            <Zap className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Ofertas <span className="text-yellow-300">Exclusivas</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8">
            Descubre descuentos especiales por tiempo limitado. 
            ¡No dejes pasar estas oportunidades únicas!
          </p>

          {/* Counter */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8">
            <Clock className="w-5 h-5" />
            <span className="font-semibold">Ofertas activas por tiempo limitado</span>
          </div>
        </div>
      </section>

      {/* Featured Stats */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gray-900">50%+</div>
              <div className="text-gray-600">Descuento promedio</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gray-900">24h</div>
              <div className="text-gray-600">Tiempo límite</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gray-900">100+</div>
              <div className="text-gray-600">Productos en oferta</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full mb-4">
              <Tag className="w-4 h-4" />
              <span className="text-sm font-semibold">OFERTAS ACTIVAS</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Productos en Promoción
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Aprovecha estos precios especiales antes de que sea demasiado tarde
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-200"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={`http://localhost:4000/public/${product.img}`}
                    alt={product.nombre}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-600 text-white font-bold px-3 py-2 rounded-full shadow-lg text-sm">
                      -{product.discount}%
                    </span>
                  </div>

                  {/* Time Left Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-gray-900 text-white px-3 py-2 rounded-full backdrop-blur-sm flex items-center gap-1 text-sm">
                      <Clock className="w-3 h-3" />
                      <span>{product.timeLeft}h</span>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span className="text-xs font-semibold text-gray-900">4.8</span>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                    {product.nombre}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.descripcion}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      ${parseFloat(product.price.replace(",", ".")).toFixed(2)}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">
                      Ahorras ${(product.originalPrice - parseFloat(product.price.replace(",", "."))).toFixed(2)}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-orange-600 text-white py-3 rounded-xl hover:bg-orange-700 transition-all duration-200 font-semibold flex items-center justify-center gap-2 group/btn"
                    >
                      <ShoppingCart className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                      Añadir
                    </button>
                    
                    <button
                      onClick={() => handleViewDetails(product.id)}
                      className="px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:border-orange-400 hover:text-orange-600 transition-all duration-200 font-semibold flex items-center gap-2"
                    >
                      <span>Ver</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                ¿No encontraste lo que buscabas?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Explora nuestra tienda completa y descubre más productos increíbles 
                con precios competitivos.
              </p>
              <button
                onClick={() => navigate("/tienda")}
                className="bg-gray-900 text-white px-8 py-4 rounded-xl hover:bg-gray-800 transition-all duration-200 font-semibold inline-flex items-center gap-3 group"
              >
                <span>Explorar Tienda Completa</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            No te pierdas las próximas ofertas
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Suscríbete y sé el primero en enterarte de nuestros descuentos exclusivos 
            y lanzamientos especiales.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors font-semibold whitespace-nowrap">
              Suscribirme
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}