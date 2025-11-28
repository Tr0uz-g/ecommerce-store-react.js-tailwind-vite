import { useCart } from "../components/context/CartContext";
import { Trash2, Shield, Truck, RefreshCw, Tag, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function FinalPurchase() {
  const navigate = useNavigate();
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, getProductPrice, totalPrice, addToCart } = useCart();
  const [ofertas, setOfertas] = useState([]);

  // Cargar productos recomendados
  useEffect(() => {
    const fetchOfertas = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/items");
        const data = await res.json();
        // Tomar 4 productos aleatorios como recomendados
        const shuffled = data.sort(() => 0.5 - Math.random());
        setOfertas(shuffled.slice(0, 4));
      } catch (error) {
        console.error("Error cargando ofertas:", error);
      }
    };
    fetchOfertas();
  }, []);

  const parsePrice = (price) => {
    if (!price) return 0;
    try {
      const priceString = price.toString().trim();
      const cleanPrice = priceString.replace(",", ".").replace(/[^\d.-]/g, "");
      const parsed = parseFloat(cleanPrice);
      return isNaN(parsed) ? 0 : parsed;
    } catch (error) {
      return 0;
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Tu carrito está vacío 🛒</h1>
          <p className="text-gray-600 mb-6">Descubre nuestros productos más populares</p>
          <button
            onClick={() => navigate("/tienda")}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Explorar Tienda
          </button>
        </div>

        {/* Productos recomendados cuando el carrito está vacío */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-8 text-center">Productos Populares</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {ofertas.map(producto => {
              const precio = parsePrice(producto.price);
              return (
                <div key={producto.id} className="bg-white rounded-lg shadow-sm border p-4 text-center hover:shadow-md transition-shadow">
                  <img 
                    src={`http://localhost:4000/public/${producto.img}`} 
                    alt={producto.nombre}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                  />
                  <h3 className="font-medium text-sm mb-2 line-clamp-2">{producto.nombre}</h3>
                  <p className="text-green-600 font-bold text-lg mb-3">${precio.toFixed(2)}</p>
                  <button 
                    onClick={() => {
                      addToCart(producto);
                      navigate('/final-purchase');
                    }}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 text-sm"
                  >
                    Añadir al Carrito
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const shippingCost = totalPrice >= 50 ? 0 : 5.99;
  const finalTotal = totalPrice + shippingCost;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Botón Volver - Solo en móvil */}
      <button
        onClick={() => navigate(-1)}
        className="lg:hidden flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Volver</span>
      </button>

      <h1 className="text-3xl font-bold mb-8">Resumen de tu Compra</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Columna principal - Carrito */}
        <div className="lg:col-span-2">
          {/* Lista de productos */}
          <div className="space-y-6">
            {cart.map((item) => {
              const itemPrice = parsePrice(item.price);
              const itemTotal = itemPrice * item.quantity;
              
              return (
                <div key={item.id} className="flex items-center gap-6 border-b pb-6">
                  <img
                    src={`http://localhost:4000/public/${item.img}`}
                    alt={item.nombre}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">{item.nombre}</h2>
                    <p className="text-gray-600">${itemPrice.toFixed(2)} c/u</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="cursor-pointer px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="text-lg font-medium">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="cursor-pointer px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                    <p className="mt-2 font-bold text-lg">
                      Total: ${itemTotal.toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="cursor-pointer text-red-500 hover:text-red-700 p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Banner de Oferta */}
          {totalPrice < 50 && (
            <div className="mt-8 p-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
              <div className="flex items-center gap-4">
                <Tag className="w-8 h-8 text-orange-600" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-orange-900">¡Envío GRATIS!</h3>
                  <p className="text-orange-700">
                    Añade ${(50 - totalPrice).toFixed(2)} más en productos y obtén envío gratis
                  </p>
                </div>
                <button 
                  onClick={() => navigate('/tienda')}
                  className="cursor-pointer bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 whitespace-nowrap"
                >
                  Seguir Comprando
                </button>
              </div>
            </div>
          )}

          {/* Botón Seguir Comprando - Solo en desktop */}
          <div className="hidden lg:flex justify-between items-center mt-8 pt-6 border-t">
            <button
              onClick={() => navigate("/tienda")}
              className="cursor-pointer flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Seguir Comprando
            </button>
            <span className="text-gray-500 text-sm">
              {cart.length} {cart.length === 1 ? 'producto' : 'productos'} en el carrito
            </span>
          </div>
        </div>

        {/* Sidebar - Resumen y Confianza (STICKY) */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 space-y-6">
            {/* Resumen de Compra */}
            <div className="bg-gray-50 rounded-lg p-6 border">
              <h3 className="text-xl font-bold mb-4">Resumen del Pedido</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Envío:</span>
                  <span className="font-semibold">
                    {totalPrice >= 50 ? (
                      <span className="text-green-600">GRATIS</span>
                    ) : (
                      '$5.99'
                    )}
                  </span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-green-600">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>
              
              {/* Garantías de Confianza */}
              <div className="mt-6 p-4 bg-white rounded border">
                <div className="grid grid-cols-3 gap-4 text-center text-xs">
                  <div>
                    <Shield className="w-5 h-5 mx-auto mb-1 text-green-600" />
                    <span className="text-gray-700">Pago Seguro</span>
                  </div>
                  <div>
                    <Truck className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                    <span className="text-gray-700">Entrega 2-3 días</span>
                  </div>
                  <div>
                    <RefreshCw className="w-5 h-5 mx-auto mb-1 text-purple-600" />
                    <span className="text-gray-700">30 días devolución</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => navigate("/pago")}
                className="cursor-pointer w-full mt-6 bg-green-600 text-white py-4 rounded-lg font-bold hover:bg-green-700 text-lg transition-colors"
              >
                Proceder al Pago
              </button>
            </div>

            {/* Productos Recomendados */}
            <div className="bg-white rounded-lg p-6 border">
              <h3 className="font-bold mb-4">También te puede interesar</h3>
              <div className="space-y-4">
                {ofertas.slice(0, 2).map(producto => {
                  const precio = parsePrice(producto.price);
                  return (
                    <div key={producto.id} className="flex gap-3">
                      <img 
                        src={`http://localhost:4000/public/${producto.img}`} 
                        alt={producto.nombre}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm line-clamp-2">{producto.nombre}</p>
                        <p className="text-green-600 font-bold">${precio.toFixed(2)}</p>
                        <button 
                          onClick={() => addToCart(producto)}
                          className="cursor-pointer text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                        >
                          Añadir
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}