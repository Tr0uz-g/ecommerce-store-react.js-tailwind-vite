import React, { useEffect, useState } from "react";
import { useCart } from "../components/context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingBag, Eye, Plus, Loader, ArrowUp } from "lucide-react";

export default function Store() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Reset scroll al cargar la página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Controlar visibilidad del botón scroll-to-top
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Función para ir al inicio
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/items");
        const data = await res.json();
        setProductos(data);
      } catch (error) {
        console.error("❌ Error cargando productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, []);

  const handleAddToCart = async (product) => {
    setAddingToCart(prev => ({ ...prev, [product.id]: true }));
    
    // Simular un pequeño delay para mejor UX
    await new Promise(resolve => setTimeout(resolve, 300));
    
    addToCart({
      id: product.id,
      nombre: product.nombre,
      price: product.price,
      img: product.img,
    });
    
    setAddingToCart(prev => ({ ...prev, [product.id]: false }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader className="w-8 h-8 animate-spin text-gray-600" />
          <p className="text-gray-600">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-gray-900 mb-4">Nuestra Colección</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubre piezas únicas que combinan estilo y comodidad para tu día a día
          </p>
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productos.slice(0, visibleCount).map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Imagen del producto */}
              <div className="relative overflow-hidden bg-[rgba(0,0,0,0.4)]">
                <img
                  src={`http://localhost:4000/public/${product.img}`}
                  alt={product.nombre}
                  className="w-full h-72 object-cover group-hover:scale-105 bg-[rgba(0,0,0,0.4)] transition-transform duration-500"
                />
                
                {/* Overlay de acciones */}
                <div className="absolute inset-0 bg-[rgba(0,0,0,0.3)] hover:bg-[rgba(0,0,0,0.5)]  transition-all duration-300 flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transform transition-all duration-200 cursor-pointer"
                    title="Ver detalles"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={addingToCart[product.id]}
                    className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transform transition-all duration-200 disabled:opacity-50 cursor-pointer"
                    title="Añadir al carrito"
                  >
                    {addingToCart[product.id] ? (
                      <Loader className="w-5 h-5 animate-spin" />
                    ) : (
                      <ShoppingBag className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Información del producto */}
              <div className="p-6">
                <h3 className="text-lg font-normal text-gray-900 mb-2 line-clamp-2">
                  {product.nombre}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                  {product.descripcion}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-light text-gray-900">
                    ${product.price}
                  </span>
                  
                  {/* Botón móvil */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={addingToCart[product.id]}
                    className="lg:hidden bg-gray-900 text-white p-2 rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    {addingToCart[product.id] ? (
                      <Loader className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Botón ver detalles (solo móvil) */}
                <button
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="lg:hidden w-full mt-4 text-gray-600 hover:text-gray-900 text-sm font-medium py-2 border-t border-gray-100"
                >
                  Ver detalles
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Botón cargar más productos */}
        {visibleCount < productos.length && (
          <div className="flex justify-center mt-16">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="cursor-pointer px-8 py-3 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-medium flex items-center space-x-2"
            >
              <span>Cargar más productos</span>
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Mensaje cuando no hay más productos */}
        {visibleCount >= productos.length && productos.length > 0 && (
          <div className="text-center mt-16">
            <p className="text-gray-500 italic">
              Has visto todos nuestros productos
            </p>
          </div>
        )}
      </div>

      {/* Botón Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 z-50 hover:scale-110 transform cursor-pointer"
          aria-label="Ir al inicio"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}