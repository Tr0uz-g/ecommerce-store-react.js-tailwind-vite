import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  ShoppingCart, 
  Users, 
  Package, 
  BarChart3, 
  X,
  Bell,
  Search,
  Settings,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState(null);
  const [newOrders, setNewOrders] = useState(3);
  const [stats, setStats] = useState({});
  const navigate = useNavigate();

  // 🔹 Conectar con API real para datos del dashboard
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:4000/api/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats(data.dashboard.estadisticasGenerales);
      }
    } catch (error) {
      console.log('Usando datos de ejemplo');
      setStats({
        totalPedidos: 45,
        ingresosTotales: 12500,
        totalUsuarios: 23,
        totalProductos: 67
      });
    }
  };

  // 🔘 Botones flotantes del panel - Mejor organizados
  const floatingButtons = [
    {
      id: 'quick-actions',
      type: 'section',
      label: 'Acciones Rápidas'
    },
    {
      id: 'add-product',
      icon: Plus,
      label: 'Nuevo Producto',
      color: 'bg-green-500 hover:bg-green-600',
      view: 'add-product',
      type: 'modal' // 🔥 Se abre como modal
    },
    {
      id: 'orders',
      icon: ShoppingCart,
      label: 'Pedidos Recientes',
      color: 'bg-blue-500 hover:bg-blue-600',
      count: newOrders,
      view: 'orders-preview',
      type: 'panel' // 🔥 Se abre como panel lateral
    },
    {
      id: 'full-views',
      type: 'section', 
      label: 'Vistas Completas'
    },
    {
      id: 'dashboard',
      icon: BarChart3,
      label: 'Dashboard Completo',
      color: 'bg-purple-500 hover:bg-purple-600',
      view: '/admin/dashboard',
      type: 'page' // 🔥 Navega a página completa
    },
    {
      id: 'products',
      icon: Package,
      label: 'Gestión de Productos',
      color: 'bg-orange-500 hover:bg-orange-600',
      view: '/admin/products',
      type: 'page'
    },
    {
      id: 'users',
      icon: Users,
      label: 'Gestión de Usuarios',
      color: 'bg-red-500 hover:bg-red-600',
      view: '/admin/users',
      type: 'page'
    }
  ];

  // 🔥 Manejar clicks según el tipo de acción
  const handleButtonClick = (button) => {
    if (button.type === 'page') {
      // Navegar a página completa
      navigate(button.view);
      setIsOpen(false); // Cerrar panel
    } else if (button.type === 'modal') {
      // Abrir modal
      setActiveView(button.view);
    } else if (button.type === 'panel') {
      // Abrir panel lateral específico
      setActiveView(button.view);
    }
  };

  return (
    <>
      {/* 🔘 Botón flotante principal */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-6 bottom-20 z-40 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300"
        title="Panel de Administración"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 180, opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -180, opacity: 0 }}
            >
              <BarChart3 className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {newOrders > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
          >
            {newOrders}
          </motion.span>
        )}
      </motion.button>

      {/* 🎪 Panel lateral principal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col"
            >
              
              {/* Header */}
              <div className="p-4 border-b bg-gradient-to-r from-gray-50 to-white">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-bold text-gray-800">Panel Admin</h2>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Buscar pedidos, productos..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              {/* Contenido */}
              <div className="flex-1 overflow-y-auto p-4">
                
                {/* Botones de acción */}
                <div className="space-y-3 mb-6">
                  {floatingButtons.map((button, index) => {
                    if (button.type === 'section') {
                      return (
                        <div key={button.id} className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-2">
                          {button.label}
                        </div>
                      );
                    }

                    return (
                      <motion.button
                        key={button.id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleButtonClick(button)}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl text-white ${button.color} shadow-lg hover:shadow-xl transition-all duration-300 relative group`}
                      >
                        <button.icon className="w-5 h-5" />
                        <span className="font-semibold text-sm flex-1 text-left">{button.label}</span>
                        
                        {button.count > 0 && (
                          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                            {button.count}
                          </span>
                        )}
                        
                        {button.type === 'page' && (
                          <ExternalLink className="w-4 h-4 opacity-70" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Vista rápida */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2 text-sm">
                    <BarChart3 className="w-4 h-4" />
                    Vista Rápida
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white p-2 rounded-lg text-center border">
                      <div className="text-blue-600 font-bold text-sm">{stats.totalPedidos || 0}</div>
                      <div className="text-gray-600">Pedidos</div>
                    </div>
                    <div className="bg-white p-2 rounded-lg text-center border">
                      <div className="text-green-600 font-bold text-sm">
                        ${stats.ingresosTotales?.toLocaleString() || 0}
                      </div>
                      <div className="text-gray-600">Ingresos</div>
                    </div>
                    <div className="bg-white p-2 rounded-lg text-center border">
                      <div className="text-purple-600 font-bold text-sm">
                        {stats.totalUsuarios || 0}
                      </div>
                      <div className="text-gray-600">Usuarios</div>
                    </div>
                    <div className="bg-white p-2 rounded-lg text-center border">
                      <div className="text-orange-600 font-bold text-sm">
                        {stats.totalProductos || 0}
                      </div>
                      <div className="text-gray-600">Productos</div>
                    </div>
                  </div>
                </div>

                {/* Alertas */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                  <div className="flex items-center gap-2 text-yellow-800">
                    <Bell className="w-4 h-4" />
                    <span className="font-semibold text-sm">Alertas</span>
                  </div>
                  <p className="text-yellow-700 text-xs mt-1">
                    {newOrders} nuevos pedidos por revisar
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t bg-gray-50">
                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate('/admin/settings')}
                    className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    Configuración
                  </button>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('token');
                      window.location.reload();
                    }}
                    className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors text-sm font-semibold"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 🎨 Modal para Agregar Producto (FUNCIONAL) */}
      <AnimatePresence>
        {activeView === 'add-product' && (
          <AddProductModal 
            onClose={() => setActiveView(null)}
            onSuccess={() => {
              setActiveView(null);
              fetchDashboardData(); // Refrescar datos
            }}
          />
        )}
      </AnimatePresence>

      {/* 📦 Panel lateral de Pedidos Recientes */}
      <AnimatePresence>
        {activeView === 'orders-preview' && (
          <OrdersPreviewPanel 
            onClose={() => setActiveView(null)}
            onViewAll={() => {
              setActiveView(null);
              navigate('/admin/orders');
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

// 🔥 Modal funcional para agregar producto
const AddProductModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    categoria: 'Street Clothes',
    price: '',
    img: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:4000/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        onSuccess();
        // Limpiar formulario
        setFormData({
          nombre: '',
          descripcion: '',
          categoria: 'Street Clothes',
          price: '',
          img: ''
        });
      } else {
        alert('Error al crear producto');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Agregar Producto</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del Producto
            </label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => setFormData({...formData, nombre: e.target.value})}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label>
            <select
              value={formData.categoria}
              onChange={(e) => setFormData({...formData, categoria: e.target.value})}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Street Clothes">Street Clothes</option>
              <option value="Sports Clothing">Sports Clothing</option>
              <option value="Casual Clothing">Casual Clothing</option>
              <option value="Accessories">Accessories</option>
              <option value="Themes">Themes</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Precio
            </label>
            <input
              type="text"
              placeholder="Ej: 16,97"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL de la Imagen
            </label>
            <input
              type="text"
              placeholder="nombre-imagen.jpg"
              value={formData.img}
              onChange={(e) => setFormData({...formData, img: e.target.value})}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors font-semibold disabled:opacity-50"
            >
              {loading ? 'Creando...' : 'Crear Producto'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// 📦 Panel lateral de Pedidos Recientes
const OrdersPreviewPanel = ({ onClose, onViewAll }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentOrders();
  }, []);

  const fetchRecentOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:4000/api/admin/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders.slice(0, 5)); // Solo últimos 5 pedidos
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
        className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">Pedidos Recientes</h3>
            <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-sm">#{order.orderNumber}</h4>
                      <p className="text-xs text-gray-600">{order.customerInfo.nombre}</p>
                      <p className="text-xs text-gray-500">{order.customerInfo.email}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'paid' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold mt-2">${order.total}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No hay pedidos recientes
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-gray-50">
          <button
            onClick={onViewAll}
            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
          >
            Ver Todos los Pedidos
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdminPanel;