import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft, ShoppingBag, Eye, Loader, ArrowUp } from "lucide-react";

export default function CategoryPage() {
  const { categoria } = useParams();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const navigate = useNavigate();

  // Mapa entre la URL y lo que realmente hay en la API
  const categoriaMap = {
    callejera: "Street Clothes",
    deportiva: "Sports Clothing",
    casual: "Casual Clothing",
    accesorios: "Accessories",
  };

  // Nombres bonitos para mostrar
  const categoriaNames = {
    callejera: "Ropa Callejera",
    deportiva: "Ropa Deportiva",
    casual: "Ropa Casual",
    accesorios: "Accesorios",
  };

  // Efecto para resetear el scroll al cargar el componente
  useEffect(() => {
    // Scroll al inicio cuando cambia la categoría
    window.scrollTo(0, 0);
  }, [categoria]);

  // Efecto para mostrar/ocultar el botón de scroll top
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Función para ir al inicio de la página
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const fetchCategoria = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:4000/api/items");
        const data = await res.json();

        const categoriaReal = categoriaMap[categoria];
        const filtrados = data.filter(
          (item) => item.categoria.toLowerCase() === categoriaReal?.toLowerCase()
        );

        setProductos(filtrados);
      } catch (error) {
        console.error("❌ Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoria();
  }, [categoria]);

  // Si no estás usando la funcionalidad de carrito, puedes eliminar esta función
  // o mantener los botones como elementos visuales sin funcionalidad
  const handleProductAction = (product) => {
    // Aquí podrías redirigir al detalle del producto o mostrar un mensaje
    navigate(`/product/${product.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <Loader className="w-8 h-8 animate-spin text-gray-600" />
          <p className="text-gray-600">Cargando colección...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner de la categoría */}
      <div className="relative w-full h-80 overflow-hidden">
        {productos.length > 0 && (
          <img
            src={`http://localhost:4000/public/${productos[0]?.categoriaImg}`}
            alt={`Banner de ${categoria}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.6)]"></div>
        
        {/* Contenido del banner */}
        <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl px-6">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver</span>
            </button>
            
            <h1 className="text-5xl font-light mb-4">
              {categoriaNames[categoria] || categoria}
            </h1>
            <p className="text-xl font-light text-white/90 max-w-2xl mx-auto">
              {productos.length} {productos.length === 1 ? 'producto' : 'productos'} encontrados
            </p>
          </div>
        </div>
      </div>

      {/* Productos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {productos.length > 0 ? (
          <>
            {/* Header de la sección */}
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-2xl font-light text-gray-900">
                  Colección {categoriaNames[categoria] || categoria}
                </h2>
                <p className="text-gray-600 mt-2">
                  Descubre nuestra selección exclusiva
                </p>
              </div>
              <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full border">
                {productos.length} items
              </span>
            </div>

            {/* Grid de productos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {productos.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  {/* Imagen del producto */}
                  <div className="relative overflow-hidden bg-gray-100">
                    <img
                      src={`http://localhost:4000/public/${product.img}`}
                      alt={product.nombre}
                      className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Overlay de acciones - Solo el botón de ver detalles */}
                    <div className="absolute inset-0 bg-[rgba(0,0,0,0.3)] group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transform transition-all duration-200 cursor-pointer"
                        title="Ver detalles"
                      >
                        <Eye className="w-5 h-5" />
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
                    </div>

                    {/* Botón ver detalles */}
                    <button
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="w-full mt-4 text-gray-600 hover:text-gray-900 text-sm font-medium py-3 border-t border-gray-100 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Ver detalles del producto
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          // Estado vacío
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-light text-gray-900 mb-4">
                No hay productos disponibles
              </h3>
              <p className="text-gray-600 mb-8">
                Próximamente añadiremos más productos a esta categoría.
              </p>
              <button
                onClick={() => navigate('/tienda')}
                className="px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-medium"
              >
                Explorar todos los productos
              </button>
            </div>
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