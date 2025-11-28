import React, { useState, useEffect, Suspense } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom"; 
import { ChevronLeft, ChevronRight, ShoppingCart, Eye, Star, Truck, Shield, Award } from "lucide-react";
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';

// Importar el componente 3D (usa React.lazy para code splitting)
const Shirt3D = React.lazy(() => import('../3D/Shirt3D'));

// Componente de carga para el 3D
const ThreeDLoader = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
  </div>
);

export default function Body() {
  
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [productosSlide, setProductosSlide] = useState([]);
  const [productos, setProductos] = useState([]);
  const [colecciones, setColecciones] = useState({});
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Scroll al inicio SOLO cuando se carga la página principal
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // 🔹 Mapa de categorías (slug ↔ API)
  const categoriaMap = {
    callejera: "Street Clothes",
    deportiva: "Sports Clothing",
    casual: "Casual Clothing",
    accesorios: "Accessories",
  };

  // 👇 generamos el inverso: API → slug
  const categoriaToSlug = Object.fromEntries(
    Object.entries(categoriaMap).map(([slug, api]) => [api, slug])
  );

  // 🔹 Traer productos desde Fastify
  useEffect(() => {
    const fetchProductos = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:4000/api/items");
        const data = await res.json();

        // Agrupar por categoría
        const agrupados = data.reduce((acc, item) => {
          const categoria = item.categoria || "Otros";
          if (!acc[categoria]) acc[categoria] = [];
          acc[categoria].push(item);
          return acc;
        }, {});

        // Slider: un producto representativo por categoría
        const productosPorCategoria = Object.values(agrupados).map(
          (items) => items[0]
        );
        setProductosSlide(productosPorCategoria);

        // Destacados: mezclar aleatoriamente y tomar 8
        const shuffled = [...data].sort(() => 0.5 - Math.random());
        setProductos(shuffled.slice(0, 8));

        // Guardar colecciones completas
        setColecciones(agrupados);
      } catch (error) {
        console.error("❌ Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, []);

  // 🔹 Slider automático
  useEffect(() => {
    if (productosSlide.length === 0) return;
    
    const interval = setInterval(() => {
      setIndex((prev) => (prev === productosSlide.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [productosSlide.length]);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? productosSlide.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === productosSlide.length - 1 ? 0 : prev + 1));
  };

  const productoActual = productosSlide[index] || {};

  // 🔹 Componente para cada sección de colección (SIN useEffect)
  const SeccionColeccion = ({ titulo, items }) => {
    const mostrar = items.slice(0, 4);

    return (
      <section className="mb-10 lg:mb-14">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 lg:mb-6 px-4 sm:px-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 text-center sm:text-left">
            {titulo}
          </h2>
          <button
            onClick={() => navigate(`/coleccion/${categoriaToSlug[titulo] || titulo.toLowerCase()}`)}
            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 transition-colors text-sm mx-auto sm:mx-0 cursor-pointer"
          >
            Ver colección completa
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 px-4 sm:px-0">
          {mostrar.map((p, idx) => {
            const esUltimo = idx === 3 && items.length > 4;

            return (
              <div
                key={p.id}
                className={`group bg-white rounded-lg sm:rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 ${
                  esUltimo ? 'relative' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={`http://localhost:4000/public/${p.img}`}
                    alt={p.nombre}
                    className="w-full h-40 sm:h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  
                  {/* Botones de acción - solo en desktop */}
                  <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                      onClick={() => navigate(`/product/${p.id}`)}
                      className="bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-lg hover:bg-white transition text-xs cursor-pointer"
                      title="Ver detalles"
                    >
                      <Eye className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => addToCart(p)}
                      className="bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-lg hover:bg-white transition text-xs cursor-pointer"
                      title="Añadir al carrito"
                    >
                      <ShoppingCart className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="p-3 sm:p-4">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 text-sm mb-1">
                    {p.nombre}
                  </h3>
                  <p className="text-gray-600 text-xs line-clamp-2 mb-2 hidden xs:block">
                    {p.descripcion}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-base sm:text-lg font-bold text-blue-600">
                      ${p.price}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs text-gray-600">4.8</span>
                    </div>
                  </div>

                  {/* Botones móvil - siempre visibles */}
                  <div className="flex gap-2 mt-2 lg:hidden">
                    <button
                      onClick={() => navigate(`/product/${p.id}`)}
                      className="flex-1 bg-gray-100 text-gray-700 py-1.5 rounded-lg hover:bg-gray-200 transition-colors font-medium text-xs flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      Ver
                    </button>
                    <button
                      onClick={() => addToCart(p)}
                      className="flex-1 bg-blue-600 text-white py-1.5 rounded-lg hover:bg-blue-700 transition-colors font-medium text-xs flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      Add
                    </button>
                  </div>

                  {/* Overlay en el último producto */}
                  {esUltimo && (
                    <div className="absolute inset-0 bg-black/80 flex items-center justify-center backdrop-blur-sm">
                      <div className="text-center text-white p-3">
                        <p className="text-sm font-semibold mb-2">
                          +{items.length - 4} productos más
                        </p>
                        <button
                          onClick={() => navigate(`/coleccion/${categoriaToSlug[titulo] || titulo.toLowerCase()}`)}
                          className="cursor-pointer bg-white text-blue-600 font-semibold px-3 py-1.5 rounded-full hover:bg-gray-100 transition-colors text-xs"
                        >
                          Ver colección
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  // 🔹 Features/Beneficios
  const features = [
    { icon: Truck, title: "Envío Gratis", description: "En compras mayores a $50" },
    { icon: Shield, title: "Pago Seguro", description: "Transacciones 100% protegidas" },
    { icon: Award, title: "Calidad Premium", description: "Productos garantizados" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section - Con Animación 3D */}
      <section className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            
            {/* Columna Izquierda - Texto y Botones */}
            <div className="text-center lg:text-left space-y-4 sm:space-y-6 z-10">
              <div className="space-y-3 sm:space-y-4">
                <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  Descubre tu
                  <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Estilo Único
                  </span>
                </h1>
                
                <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Moda que expresa quien eres. Calidad premium, diseños exclusivos 
                  y precios increíbles.
                </p>
              </div>

              {/* Botones */}
              <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => {
                    document.getElementById("destacados")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="cursor-pointer bg-white text-gray-900 font-bold px-6 py-3 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl text-sm sm:text-base flex items-center justify-center gap-2 group"
                >
                  <span>Explorar Colección</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button
                  onClick={() => navigate("/tienda")}
                  className="cursor-pointer border border-white text-white font-bold px-6 py-3 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                >
                  Ver Tienda Completa
                </button>
              </div>

              {/* Stats */}
              <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 pt-3">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold">500+</div>
                  <div className="text-xs sm:text-sm text-gray-300">Productos</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold">4.9★</div>
                  <div className="text-xs sm:text-sm text-gray-300">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold">10K+</div>
                  <div className="text-xs sm:text-sm text-gray-300">Clientes</div>
                </div>
              </div>
            </div>

            {/* Columna Derecha - Animación 3D */}
            <div className="relative h-56 sm:h-64 lg:h-80 xl:h-96 flex items-center justify-center">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm">
                <Canvas
                  camera={{ position: [0, 0, 5], fov: 50 }}
                  style={{ width: '100%', height: '100%' }}
                  gl={{ antialias: true }}
                >
                  <ambientLight intensity={0.6} />
                  <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={0.8} />
                  <pointLight position={[-10, -10, -10]} intensity={0.5} />
                  
                  <Suspense fallback={null}>
                    <Shirt3D position={[0, 0, 0]} scale={1.5} />
                    <Environment preset="city" />
                  </Suspense>
                  
                  <OrbitControls 
                    enableZoom={false} 
                    enablePan={false}
                    autoRotate={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 3}
                    enableDamping
                    dampingFactor={0.05}
                  />
                </Canvas>
                
                {/* Loading state */}
                <Suspense fallback={<ThreeDLoader />}>
                  {/* El contenido 3D se carga aquí */}
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resto del código permanece igual */}
      {/* Features/Beneficios - Una sola sección */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-4 sm:p-5">
                <div className="bg-blue-100 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                  <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-1">{feature.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slider representativo por categoría */}
      {productosSlide.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-center">
              {/* Imagen + Flechas */}
              <div className="relative order-2 lg:order-1">
                <div className="relative overflow-hidden rounded-lg sm:rounded-xl shadow-md">
                  <img
                    src={`http://localhost:4000/public/${productoActual.img}`}
                    alt={productoActual.nombre}
                    className="w-full h-56 sm:h-64 lg:h-72 object-cover transition-transform duration-500"
                  />
                  
                  {/* Indicadores del slider */}
                  <div className="absolute bottom-2 sm:bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1">
                    {productosSlide.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          i === index ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Flechas */}
                <button
                  onClick={prevSlide}
                  className="cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
                >
                  <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
                >
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>

              {/* Descripción */}
              <div className="space-y-3 sm:space-y-4 order-1 lg:order-2">
                <div>
                  <span className="text-blue-600 font-semibold text-xs uppercase tracking-wide">
                    Producto Destacado
                  </span>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mt-1 mb-2 sm:mb-3">
                    {productoActual.nombre}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3 sm:mb-4">
                    {productoActual.descripcion}
                  </p>
                </div>
                
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">
                    ${productoActual.price}
                  </span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    En stock
                  </span>
                </div>

                <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                  <button
                    onClick={() => addToCart(productoActual)}
                    className="cursor-pointer flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Añadir al Carrito
                  </button>
                  <button
                    onClick={() => navigate(`/product/${productoActual.id}`)}
                    className="cursor-pointer px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:border-blue-400 hover:text-blue-600 transition-all duration-300 font-semibold text-sm"
                  >
                    Ver Detalles
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Productos destacados */}
      <section id="destacados" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
            Productos Destacados
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Descubre nuestras selecciones más populares y mejor valoradas
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {productos.map((p) => (
            <div
              key={p.id}
              className="group bg-white rounded-lg sm:rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200"
            >
              <div className="relative overflow-hidden">
                <img
                  src={`http://localhost:4000/public/${p.img}`}
                  alt={p.nombre}
                  className="w-full h-40 sm:h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div className="p-3 sm:p-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 text-sm mb-1">
                  {p.nombre}
                </h3>
                <p className="text-gray-600 text-xs line-clamp-2 mb-2 hidden xs:block">
                  {p.descripcion}
                </p>
                
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <span className="text-base sm:text-lg font-bold text-blue-600">
                    ${p.price}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs text-gray-600">4.8</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="cursor-pointer flex-1 bg-gray-100 text-gray-700 py-1.5 rounded-lg hover:bg-gray-200 transition-colors font-medium text-xs flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3 h-3" />
                    Ver
                  </button>
                  <button
                    onClick={() => addToCart(p)}
                    className="cursor-pointer flex-1 bg-blue-600 text-white py-1.5 rounded-lg hover:bg-blue-700 transition-colors font-medium text-xs flex items-center justify-center gap-1"
                  >
                    <ShoppingCart className="w-3 h-3" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Colecciones dinámicas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
            Nuestras Colecciones
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Explora por categorías y encuentra tu estilo perfecto
          </p>
        </div>

        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          {Object.entries(colecciones).map(([categoria, items]) => (
            <SeccionColeccion
              key={categoria}
              titulo={categoria}
              items={items}
            />
          ))}
        </div>
      </main>
    </div>
  );
}