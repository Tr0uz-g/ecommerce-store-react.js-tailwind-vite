import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Calendar, Star, ArrowRight, Eye, Zap, TrendingUp } from "lucide-react";

export default function News() {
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
        // Simular productos nuevos con fecha de lanzamiento
        const newProducts = data.slice(-6).map((product, index) => ({
          ...product,
          isNew: true,
          launchDate: new Date(Date.now() - (index * 2 * 24 * 60 * 60 * 1000)), // Días diferentes
          rating: 4.5 + (Math.random() * 0.5) // Rating entre 4.5 y 5.0
        }));
        setProducts(newProducts);
      })
      .catch((err) => console.error("Error cargando novedades:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleAddToCart = (product) => {
    console.log("Añadiendo al carrito:", product);
  };

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  const getDaysAgo = (date) => {
    const diffTime = Math.abs(new Date() - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1 ? "Hoy" : `Hace ${diffDays} días`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="text-gray-600">Descubriendo novedades...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full backdrop-blur-sm mb-6">
            <Zap className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-300 bg-clip-text text-transparent">
              Novedades
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8">
            Descubre lo último en moda y estilo. Productos recién llegados 
            que marcan tendencia esta temporada.
          </p>

          {/* Launch Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">Lanzamientos recientes</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-indigo-600">6+</div>
              <div className="text-gray-600">Nuevos productos</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-indigo-600">4.8★</div>
              <div className="text-gray-600">Rating promedio</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-indigo-600">24h</div>
              <div className="text-gray-600">Envío express</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full mb-4">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-semibold">TENDENCIA ACTUAL</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Últimos Lanzamientos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Productos frescos que acaban de llegar a nuestra colección. 
              Sé el primero en lucirlos.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-indigo-200"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={`http://localhost:4000/public/${product.img}`}
                    alt={product.nombre}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* New Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-green-600 text-white font-bold px-3 py-2 rounded-full shadow-lg text-sm">
                      NUEVO
                    </span>
                  </div>

                  {/* Time Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-gray-900 text-white px-3 py-2 rounded-full backdrop-blur-sm flex items-center gap-1 text-sm">
                      <Calendar className="w-3 h-3" />
                      <span>{getDaysAgo(product.launchDate)}</span>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span className="text-xs font-semibold text-gray-900">
                        {product.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Quick Actions Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <button
                        onClick={() => handleViewDetails(product.id)}
                        className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-200"
                        title="Ver detalles"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-200"
                        title="Añadir al carrito"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {product.nombre}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.descripcion}
                  </p>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      ${parseFloat(product.price.replace(",", ".")).toFixed(2)}
                    </span>
                    <div className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{getDaysAgo(product.launchDate)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-all duration-200 font-semibold flex items-center justify-center gap-2 group/btn"
                    >
                      <ShoppingCart className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                      Añadir al Carrito
                    </button>
                    
                    <button
                      onClick={() => handleViewDetails(product.id)}
                      className="px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:border-indigo-400 hover:text-indigo-600 transition-all duration-200 font-semibold flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                ¿Quieres ver más productos?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Explora nuestra colección completa y descubre todos los productos 
                disponibles en Jibson.
              </p>
              <button
                onClick={() => navigate("/tienda")}
                className="bg-gray-900 text-white px-8 py-4 rounded-xl hover:bg-gray-800 transition-all duration-200 font-semibold inline-flex items-center gap-3 group"
              >
                <span>Ver Tienda Completa</span>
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
            Sé el primero en conocer las novedades
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Suscríbete a nuestro newsletter y recibe notificaciones exclusivas 
            sobre nuevos lanzamientos y tendencias.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors font-semibold whitespace-nowrap">
              Suscribirme
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}