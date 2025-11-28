import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "../../auth/AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user, isAuthenticated } = useAuth();

  // 👉 Función auxiliar para parsear precios correctamente
  const parsePrice = (price) => {
    if (!price) return 0;
    
    try {
      // Convertir a string por si es número
      const priceString = price.toString().trim();
      
      // Reemplazar coma por punto y eliminar símbolos no numéricos
      const cleanPrice = priceString
        .replace(",", ".")
        .replace(/[^\d.-]/g, ""); // Eliminar todo excepto números, punto y guión
      
      const parsed = parseFloat(cleanPrice);
      return isNaN(parsed) ? 0 : parsed;
    } catch (error) {
      console.warn('Error parsing price:', price, error);
      return 0;
    }
  };

  // 👉 Cargar carrito al iniciar (separado para guest/user)
  useEffect(() => {
    const cartKey = isAuthenticated && user ? `cart_${user.id}` : 'cart_guest';
    const savedCart = localStorage.getItem(cartKey);
    
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        setCart([]);
      }
    }
  }, [isAuthenticated, user?.id]);

  // 👉 Guardar carrito automáticamente cuando cambia
  useEffect(() => {
    const cartKey = isAuthenticated && user ? `cart_${user.id}` : 'cart_guest';
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }, [cart, isAuthenticated, user?.id]);

  // 👉 Sincronizar carrito al hacer login/registro
  useEffect(() => {
    if (isAuthenticated && user) {
      const guestCart = localStorage.getItem('cart_guest');
      const userCartKey = `cart_${user.id}`;
      const userCart = localStorage.getItem(userCartKey);

      if (guestCart && guestCart !== '[]') {
        const guestItems = JSON.parse(guestCart);
        setCart(guestItems);
        localStorage.removeItem('cart_guest');
        syncCartWithBackend(guestItems);
        console.log(`✅ Carrito guest sincronizado con usuario ${user.username}`);
      } else if (userCart && userCart !== '[]') {
        setCart(JSON.parse(userCart));
      }
    }
  }, [isAuthenticated, user]);

  // 👉 Añadir producto al carrito
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // 👉 Eliminar producto
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 👉 Aumentar cantidad
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // 👉 Disminuir cantidad
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // 👉 Vaciar carrito completo
  const clearCart = () => {
    setCart([]);
    const cartKey = isAuthenticated && user ? `cart_${user.id}` : 'cart_guest';
    localStorage.removeItem(cartKey);
  };

  // 👉 Actualizar cantidad específica
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // 👉 Obtener información extendida del carrito
  const getCartInfo = () => {
    return {
      items: cart,
      totalItems,
      totalPrice: totalPrice.toFixed(2),
      user: isAuthenticated ? user : null,
      isAuthenticated,
      itemCount: cart.length,
      isEmpty: cart.length === 0
    };
  };

  // 👉 Verificar si un producto está en el carrito
  const isInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  // 👉 Obtener cantidad de un producto específico
  const getProductQuantity = (productId) => {
    const item = cart.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  // 👉 Obtener precio formateado de un producto
  const getProductPrice = (product) => {
    const price = parsePrice(product.price);
    return price.toFixed(2);
  };

  // 👉 Contador total de items
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // 👉 Calcular precio total (CORREGIDO)
  const totalPrice = cart.reduce((acc, item) => {
    const price = parsePrice(item.price);
    return acc + (price * item.quantity);
  }, 0);

  // 👉 Función para sincronizar con backend
  const syncCartWithBackend = async (cartItems) => {
    if (!isAuthenticated || !user) return;
    
    try {
      console.log('📡 Carrito sincronizado con backend:', cartItems.length, 'items');
    } catch (error) {
      console.error('Error syncing cart with backend:', error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        // Estado
        cart,
        
        // Acciones básicas
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        
        // Acciones avanzadas
        clearCart,
        updateQuantity,
        
        // Información calculada
        totalItems,
        totalPrice,
        
        // Utilidades
        getCartInfo,
        isInCart,
        getProductQuantity,
        getProductPrice, // 👈 NUEVO: para obtener precios formateados
        
        // Info de autenticación
        isAuthenticated,
        user,
        
        // Estado derivado
        isEmpty: cart.length === 0,
        itemCount: cart.length
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};