import { Outlet } from "react-router-dom";
import './App.css'
import Footer from './components/footcomponent/Footer'
import FloatingCartButton from './components/lucidecomponents/FloatingCartButton'
import Navbar from './components/navcomponent/Navbar'
import SubNavBar from './components/navcomponent/SubNavBar'
import AdminPanel from './components/admin/AdminPanel'
import { useAuth } from "./auth/AuthContext"; // Importa el contexto

function App() {
  const { user, isAdmin } = useAuth() // Usa el contexto directamente

  console.log('👤 Estado actual - Usuario:', user?.email, 'Admin:', isAdmin)

  return (
    <>
      <div className="contaienr-app">
        <Navbar />
        <SubNavBar />
        <main className="flex-1 mt-15 min-h-screen">
          <Outlet />
        </main>
        <FloatingCartButton />
        
        {/* Mostrar panel admin usando la propiedad isAdmin del contexto */}
        {isAdmin && <AdminPanel />}
        
        <Footer />
      </div>
    </>
  )
}

export default App