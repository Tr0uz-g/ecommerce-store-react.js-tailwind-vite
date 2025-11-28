import { StrictMode } from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { CartProvider } from './components/context/CartContext.jsx'
import { AuthProvider } from './auth/AuthContext.jsx'
import PrivateRoute from './auth/PrivateRoute.jsx'

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import Store from './pages/Store.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Offers from './pages/Offers.jsx'
import News from './pages/News.jsx'
import Contact from './pages/Contact.jsx'
import CategoryPage from './pages/colecciones/CategoryPage.jsx'
import Product from './pages/Product.jsx'
import FinalPurchase from './pages/FinalPurchase.jsx'
import Pay from './pages/Pay.jsx'

// Importa las páginas de admin
import AdminDashboard from './pages/adminPages/AdminDashboard.jsx'
import AdminProducts from './pages/adminPages/AdminProducts.jsx'
import AdminUsers from './pages/adminPages/AdminUsers.jsx'
import AdminOrders from './pages/adminPages/AdminOrders.jsx'
import AdminSettings from './pages/adminPages/AdminSettings.jsx'

const router = createBrowserRouter([ 
  {
    path: '/',
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
        { index: true , element: <Home /> },
        { path: 'tienda', element: <Store /> },
        { path: 'ofertas', element: <Offers /> },
        { path: 'novedades', element: <News /> },
        { path: 'nosotros', element: <AboutUs /> },
        { path: 'contacto', element: <Contact /> },
        { path: 'coleccion/:categoria', element: <CategoryPage /> },
        { path: 'product/:id', element: <Product /> },
        { path: 'comprar', element: <FinalPurchase /> },
        { path: 'pago', element: <Pay /> },
        
        // Rutas de Administración (Protegidas)
        {
          path: 'admin/dashboard',
          element: (
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          )
        },
        {
          path: 'admin/products',
          element: (
            <PrivateRoute>
              <AdminProducts />
            </PrivateRoute>
          )
        },
        {
          path: 'admin/users',
          element: (
            <PrivateRoute>
              <AdminUsers />
            </PrivateRoute>
          )
        },
        {
          path: 'admin/orders',
          element: (
            <PrivateRoute>
              <AdminOrders />
            </PrivateRoute>
          )
        },
        {
          path: 'admin/settings',
          element: (
            <PrivateRoute>
              <AdminSettings />
            </PrivateRoute>
          )
        },
        
        // Redirección para /admin
        {
          path: 'admin',
          element: <Navigate to="/admin/dashboard" replace />
        }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  </StrictMode>
)