import { ShoppingCart, X, Trash2, Plus, Minus, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../../auth/useAuth";

export default function FloatingCartButton() {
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
    isAuthenticated 
  } = useCart();
  
  const { user, logout } = useAuth();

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
    <div className="md:hidden"> {/* 👈 SOLO EN MOBILE */}
      {/* Botón flotante */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center gap-2 ${
          cart.length > 0 
            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
            : 'bg-gray-600 hover:bg-gray-700 text-white'
        }`}
      >
        <ShoppingCart className="w-6 h-6" />
        
        {/* Contador de items */}
        {totalItems > 0 && (
          <span className={`px-2 py-1 rounded-full text-xs font-bold min-w-6 text-center ${
            cart.length > 0 ? 'bg-red-500' : 'bg-gray-500'
          }`}>
            {totalItems}
          </span>
        )}
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Drawer del carrito */}
      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "translate-x-full"}
        w-full flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b bg-white sticky top-0">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-lg font-bold">Tu Carrito</h2>
              {isAuthenticated && user && (
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {user.username}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Botón logout para usuarios logueados */}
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
              className="p-2 text-gray-500 hover:text-black transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Lista de productos */}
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
              <div key={item.id} className="flex items-center gap-4 p-3 border rounded-lg bg-white hover:bg-gray-50 transition">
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
                    ${parseFloat(item.price.toString().replace(",", ".")).toFixed(2)}
                  </p>
                  
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="p-1 hover:bg-gray-200 rounded transition"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-semibold min-w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="p-1 hover:bg-gray-200 rounded transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded transition ml-auto"
                      title="Eliminar producto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer fijo */}
        {cart.length > 0 && (
          <div className="p-4 border-t bg-white sticky bottom-0 space-y-3">
            {/* Resumen */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Productos:</span>
                <span>{totalItems} items</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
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
                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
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
    </div>
  );
}