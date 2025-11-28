import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../components/context/CartContext";
import { Search, Move, Plus } from "lucide-react";

export default function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [related, setRelated] = useState([]);
  const [loadingRelated, setLoadingRelated] = useState(true);

  // estados para talla y color
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Negro");

  // estados para el zoom
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [showZoomHint, setShowZoomHint] = useState(true);
  const imageRef = useRef(null);

  const sizes = ["XS", "S", "M", "L", "XL"];
  const colors = [
    { name: "Negro", value: "bg-gray-900" },
    { name: "Blanco", value: "bg-white border" },
    { name: "Azul", value: "bg-blue-600" },
    { name: "Rojo", value: "bg-red-600" },
    { name: "Gris", value: "bg-gray-600" }
  ];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/items/${id}`);
        if (!res.ok) throw new Error(" Producto no encontrado");
        const data = await res.json();
        setProduct(data);
        fetchRelated(data.categoria, data.id);
      } catch (err) {
        console.error(err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    const fetchRelated = async (categoria, currentId) => {
      try {
        const res = await fetch("http://localhost:4000/api/items");
        const data = await res.json();
        const filtered = data.filter(
          (p) => p.categoria === categoria && p.id !== currentId
        );
        setRelated(filtered);
      } catch (err) {
        console.error(" Error cargando productos similares:", err);
      } finally {
        setLoadingRelated(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Manejar el zoom y movimiento de la imagen
  const handleMouseMove = (e) => {
    if (!imageRef.current || !isZoomed) return;

    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomPosition({ x, y });
  };

  const handleZoomToggle = () => {
    setIsZoomed(!isZoomed);
    setShowZoomHint(false);
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      nombre: product.nombre,
      price: product.price,
      img: product.img,
      talla: selectedSize,
      color: selectedColor,
    });
    
    // Feedback visual
    const button = document.querySelector('.add-to-cart-btn');
    if (button) {
      button.classList.add('bg-green-600');
      setTimeout(() => {
        button.classList.remove('bg-green-600');
        button.classList.add('bg-blue-600');
      }, 500);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
  
  if (!product) return (
    <div className="text-center py-12">
      <p className="text-xl text-gray-600">Producto no encontrado</p>
      <Link to="/tienda" className="text-blue-600 hover:underline mt-4 inline-block">
        Volver a la tienda
      </Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Grid principal mejorado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Sección de imagen con zoom */}
        <div className="relative">
          <div 
            ref={imageRef}
            className={`relative w-full max-w-2xl h-[500px] overflow-hidden rounded-2xl shadow-2xl bg-gray-100 cursor-${isZoomed ? 'zoom-out' : 'zoom-in'}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setIsZoomed(false)}
            onClick={handleZoomToggle}
          >
            <img
              src={`http://localhost:4000/public/${product.img}`}
              alt={product.nombre}
              className={`w-full h-full object-cover transition-transform duration-200 ${
                isZoomed ? 'scale-150' : 'scale-100'
              }`}
              style={{
                transformOrigin: isZoomed ? `${zoomPosition.x}% ${zoomPosition.y}%` : 'center'
              }}
            />
            
            {/* Overlay de controles */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleZoomToggle();
                }}
                className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition cursor-pointer"
                title={isZoomed ? "Salir del zoom" : "Activar zoom"}
              >
                {isZoomed ? <Move className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>
            </div>

            {/* Indicador de zoom */}
            {showZoomHint && !isZoomed && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/75 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                👆 Haz clic para hacer zoom
              </div>
            )}
          </div>

          {/* Miniaturas */}
          <div className="flex gap-3 mt-4">
            <div className="w-20 h-20 rounded-lg overflow-hidden border-2 border-blue-500">
              <img
                src={`http://localhost:4000/public/${product.img}`}
                alt={product.nombre}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Información del producto */}
        <div className="flex flex-col justify-center space-y-6">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-blue-600">Inicio</Link>
            <span className="mx-2">/</span>
            <Link to="/tienda" className="hover:text-blue-600">Tienda</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">{product.nombre}</span>
          </nav>

          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {product.nombre}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {product.descripcion}
            </p>
            
            <div className="flex items-center gap-4 mb-6">
              <p className="text-4xl font-bold text-blue-600">
                {product.price} $
              </p>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                En stock
              </span>
            </div>
          </div>

          {/* Selector de tallas */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-gray-900">Tallas</h3>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-xl border-2 font-medium transition-all duration-200 cursor-pointer ${
                    selectedSize === size
                      ? "bg-blue-600 text-white border-blue-600 shadow-lg scale-105"
                      : "bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:shadow-md"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Selector de colores */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-gray-900">Colores</h3>
            <div className="flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`relative p-1 rounded-full border-2 transition-all duration-200 cursor-pointer ${
                    selectedColor === color.name
                      ? "border-blue-600 scale-110 ring-2 ring-blue-200"
                      : "border-gray-300 hover:scale-105"
                  }`}
                  title={color.name}
                >
                  <div className={`w-10 h-10 rounded-full ${color.value}`}></div>
                  {selectedColor === color.name && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Resumen de selección */}
          <div className="bg-gray-50 rounded-xl p-4 border">
            <p className="text-sm text-gray-600">
              Seleccionado: <span className="font-semibold text-gray-900">{selectedSize}</span> •{" "}
              <span className="font-semibold text-gray-900">{selectedColor}</span>
            </p>
          </div>

          {/* Botón de añadir al carrito */}
          <button
            onClick={handleAddToCart}
            className="add-to-cart-btn w-full bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-3 cursor-pointer"
          >
            <Plus className="w-6 h-6" />
            Añadir al carrito
          </button>

          {/* Información adicional */}
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
              </svg>
              Envío gratis
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              30 días de devolución
            </div>
          </div>
        </div>
      </div>

      {/* Productos similares mejorados */}
      <div className="border-t pt-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Productos relacionados
          </h2>
          <Link 
            to="/tienda" 
            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
          >
            Ver todos
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </Link>
        </div>
        
        {loadingRelated ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : related.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No hay productos similares en esta categoría.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <div
                key={p.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200"
              >
                <Link to={`/product/${p.id}`} className="block">
                  <div className="relative overflow-hidden">
                    <img
                      src={`http://localhost:4000/public/${p.img}`}
                      alt={p.nombre}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                      {p.nombre}
                    </h3>
                    <p className="text-lg font-bold text-blue-600">{p.price} €</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}