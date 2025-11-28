import React from 'react';
import { ShoppingCart } from 'lucide-react';

const AdminOrders = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Pedidos</h1>
          <p className="text-gray-600 mt-2">Revisa y gestiona todos los pedidos</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center py-12 text-gray-500">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold mb-2">Gestión de pedidos en desarrollo</h3>
            <p>Aquí podrás ver todos los pedidos, cambiar estados y gestionar envíos.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;