import { ShoppingCart, X, Trash2, Plus, Minus, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import { useCart } from "../context/CartContext";
import { useAuth } from "../../auth/useAuth";

export default function ShoppingCartButton() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  
  const { 
    cart, 
    removeFromCart, 
    increaseQuantity, 
    decreaseQuantity, 
    totalItems, 
    totalPrice,
    clearCart,
    getProductPrice
  } = useCart();
  
  const { user, logout, isAuthenticated } = useAuth();

  // 👉 Cerrar carrito al navegar
  useEffect(() => {
    const handleRouteChange = () => setOpen(false);
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  // 👉 Manejar tecla Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    
    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  const handleCheckout = () => {
    setOpen(false);
    navigate("/comprar");
  };

  const handleLogout = () => {
    logout();
    setOpen(false);
  };

  return (
    <>
      {/* Botón carrito (PC) - Mejorado */}
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 relative cursor-pointer"
      >
        <ShoppingCart className="w-5 h-5" />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full min-w-5 text-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Overlay mejorado */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer mejorado */}
      <div
        className={`fixed top-0 right-0 w-96 h-full bg-white shadow-xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header mejorado */}
        <div className="flex justify-between items-center p-4 border-b bg-white">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-lg font-bold text-gray-800">Tu carrito de compra:</h2>
              {isAuthenticated && user && (
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {user.username}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-red-600 transition"
                title="Cerrar sesión"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
            
            <button 
              onClick={() => setOpen(false)}
              className="p-2 text-gray-500 hover:text-black transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Lista mejorada */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-2">Tu carrito está vacío</p>
              <p className="text-gray-400 text-sm">¡Descubre nuestros productos!</p>
              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/tienda");
                }}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Ir a la Tienda
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-3 border rounded-lg bg-white hover:bg-gray-50 transition-all duration-200">
                <img
                  src={`http://localhost:4000/public/${item.img}`}
                  alt={item.nombre}
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/80x80?text=Imagen+no+disponible';
                  }}
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">{item.nombre}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{item.descripcion}</p>
                  <p className="text-lg font-bold text-blue-600 mt-1">
                    ${getProductPrice(item)}
                  </p>
                  
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="p-1 bg-[rgba(0,0,0,0.5)] hover:bg-[rgba(0,0,0,0.8)] rounded transition cursor-pointer"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-semibold min-w-6 text-center text-black">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="p-1 bg-[rgba(0,0,0,0.5)] hover:bg-[rgba(0,0,0,0.8)] rounded transition cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded transition ml-auto"
                      title="Eliminar producto"
                    >
                      <Trash2 className="w-4 h-4 cursor-pointer"  />
                    </button>
                  </div>
                  
                  <p className="text-sm font-semibold text-gray-800 mt-2">
                    Total: ${(getProductPrice(item) * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer mejorado */}
        {cart.length > 0 && (
          <div className="p-4 border-t bg-gray-50 space-y-3">
            {/* Resumen */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Productos:</span>
                <span>{totalItems} items</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-800">
                <span>Total:</span>
                <span className="text-green-600">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Acciones */}
            <div className="flex gap-2">
              <button
                onClick={clearCart}
                className="flex-1 bg-gray-500 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition"
              >
                Vaciar Carrito
              </button>
              
              <button
                onClick={handleCheckout}
                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                Comprar
              </button>
            </div>

            {/* Mensaje para guests */}
            {!isAuthenticated && (
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800 text-center">
                  💡 <strong>Inicia sesión</strong> para guardar tu carrito
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}