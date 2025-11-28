import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Shirt, Home, Store, Tag, Sparkles, Users, Phone, User, LogOut } from "lucide-react";
import ShoppingCartButton from "../lucidecomponents/ShoppingCartButton";
import UserAuthModal from "../lucidecomponents/UserIcon";
import { useAuth } from "../../auth/useAuth";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const links = [
    { name: "Inicio", path: "/", icon: Home },
    { name: "Tienda", path: "/tienda", icon: Store },
    { name: "Ofertas", path: "/ofertas", icon: Tag },
    { name: "Novedades", path: "/novedades", icon: Sparkles },
    { name: "Nosotros", path: "/nosotros", icon: Users },
    { name: "Contacto", path: "/contacto", icon: Phone }
  ];

  const categoriasItems = [
    { name: "Ropa Callejera", path: "/coleccion/callejera" },
    { name: "Ropa Deportiva", path: "/coleccion/deportiva" },
    { name: "Ropa Casual", path: "/coleccion/casual" },
    { name: "Accesorios", path: "/coleccion/accesorios" },
  ];

  // Cerrar menú al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.menu-button')) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  const handleLoginClick = () => {
    setMobileMenuOpen(false);
    setAuthModalOpen(true);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold hover:text-gray-200 transition">
            Jibson.
          </Link>

          {/* Links (desktop con underline animado) */}
          <div className="hidden md:flex space-x-6">
            {links.map((link, idx) => (
              <Link
                key={idx}
                to={link.path}
                className="relative group font-medium"
              >
                <span className="text-white transition">{link.name}</span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            {/* UserAuthModal para desktop (se controla a sí mismo) */}
            <UserAuthModal />
            <ShoppingCartButton />
          </div>

          {/* Botón menú (mobile) */}
          <button
            className="menu-button md:hidden"
            onClick={(e) => {
              e.stopPropagation();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm" />
      )}

      {/* Mobile Menu Sidebar */}
      <div className={`
        mobile-menu md:hidden fixed top-0 right-0 h-full w-80 max-w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Header del menú */}
        <div className="p-6 border-b border-gray-200 bg-blue-600 text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Menú</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white hover:text-gray-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Contenido del menú con scroll */}
        <div className="h-full flex flex-col">
          {/* Sección scrollable */}
          <div className="flex-1 overflow-y-auto">
            {/* Navegación principal */}
            <div className="p-4">
              <nav className="space-y-2">
                {links.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center gap-3 p-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-200"
                  >
                    <link.icon className="w-5 h-5" />
                    <span className="font-medium">{link.name}</span>
                  </Link>
                ))}
              </nav>

              {/* Separador */}
              <div className="my-4 border-t border-gray-200" />

              {/* Categorías */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
                  <Shirt className="w-4 h-4" />
                  Categorías
                </div>
                {categoriasItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center gap-3 p-3 text-left text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors duration-200"
                  >
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
              </div>

              {/* Separador */}
              <div className="my-4 border-t border-gray-200" />

              {/* Acciones de usuario */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
                  Cuenta
                </div>
                <div className="space-y-2">
                  {isAuthenticated ? (
                    // Usuario logueado - muestra nombre y botón de logout
                    <>
                      <div className="flex items-center gap-3 p-3 text-gray-700 bg-gray-50 rounded-lg">
                        <User className="w-5 h-5" />
                        <div>
                          <span className="font-medium block">Hola, {user?.username}</span>
                          <span className="text-sm text-gray-500">{user?.email}</span>
                        </div>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="cursor-pointer w-full flex items-center justify-center gap-2 p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Cerrar Sesión</span>
                      </button>
                    </>
                  ) : (
                    // Usuario no logueado - botón que abre el modal
                    <button
                      onClick={handleLoginClick}
                      className="cursor-pointer w-full flex items-center justify-center gap-2 p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <User className="w-5 h-5" />
                      <span className="font-medium">Iniciar Sesión</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer fijo */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="text-center text-sm text-gray-500">
              <p className="font-semibold">Jibson Store</p>
              <p className="text-xs mt-1">Moda urbana premium</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de autenticación controlado desde el menú móvil */}
      <UserAuthModal 
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
      />
    </nav>
  );
}